-- ====================================================================
-- GROWVEX RESTAURANT SYSTEMS — MILESTONE 1: PRODUCTION DATABASE FOUNDATION
-- PostgreSQL / Supabase Migration File (Second Security Audit & Correction)
-- Version: 20261205000001
-- ====================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ====================================================================
-- 1. ENUMS & TYPES (Safe Idempotent Definition)
-- ====================================================================
DO $$ BEGIN
    CREATE TYPE public.user_role AS ENUM (
        'platform_owner',
        'restaurant_owner',
        'branch_manager',
        'staff'
    );
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- ====================================================================
-- 2. FOUNDATIONAL TABLES
-- ====================================================================

-- Profiles (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Platform Admins (Growvex Super Admins / Platform Owners)
CREATE TABLE IF NOT EXISTS public.platform_admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Subscription Plans
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    price_sar NUMERIC(10,2) NOT NULL DEFAULT 0.00 CHECK (price_sar >= 0.00),
    max_branches INTEGER NOT NULL DEFAULT 1 CHECK (max_branches > 0),
    features JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Restaurants (Multi-tenant root with explicit Saudi VAT validation)
CREATE TABLE IF NOT EXISTS public.restaurants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    currency TEXT NOT NULL DEFAULT 'SAR',
    is_vat_registered BOOLEAN DEFAULT FALSE NOT NULL,
    vat_number TEXT,
    tax_rate NUMERIC(5,2) NOT NULL DEFAULT 15.00 CHECK (tax_rate >= 0.00 AND tax_rate <= 100.00),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT chk_vat_registration CHECK (
        (is_vat_registered = FALSE AND tax_rate >= 0.00) OR
        (is_vat_registered = TRUE AND vat_number IS NOT NULL AND tax_rate > 0.00)
    )
);

-- Branches (Each restaurant supports multiple physical or virtual branches)
CREATE TABLE IF NOT EXISTS public.branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT 'Riyadh',
    address TEXT,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    CONSTRAINT branches_id_restaurant_id_uq UNIQUE (id, restaurant_id)
);

-- Restaurant Members (Links users to restaurants with strict RBAC & tenant-safe composite branch foreign key)
CREATE TABLE IF NOT EXISTS public.restaurant_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    branch_id UUID,
    role public.user_role NOT NULL DEFAULT 'staff',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(restaurant_id, user_id),
    CONSTRAINT fk_member_branch FOREIGN KEY (branch_id, restaurant_id) 
        REFERENCES public.branches(id, restaurant_id) ON DELETE SET NULL (branch_id)
);

-- Subscriptions (Tenant billing & plan status)
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL UNIQUE,
    plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE RESTRICT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'trialing', 'canceled', 'past_due')),
    current_period_end TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Restaurant Settings (Tenant-specific operational configuration)
CREATE TABLE IF NOT EXISTS public.restaurant_settings (
    restaurant_id UUID PRIMARY KEY REFERENCES public.restaurants(id) ON DELETE CASCADE,
    allow_dine_in_qr BOOLEAN DEFAULT TRUE NOT NULL,
    allow_takeaway BOOLEAN DEFAULT TRUE NOT NULL,
    receipt_header TEXT,
    receipt_footer TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Audit Logs (Security and administrative change tracking, immutable to clients)
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ====================================================================
-- 3. PERFORMANCE INDEXES
-- ====================================================================
CREATE INDEX IF NOT EXISTS idx_branches_restaurant_id ON public.branches(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_restaurant_members_restaurant_id ON public.restaurant_members(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_restaurant_members_user_id ON public.restaurant_members(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_restaurant_id ON public.audit_logs(restaurant_id);

-- ====================================================================
-- 4. AUTOMATIC PROFILE PROVISIONING & PROTECTION TRIGGERS
-- ====================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER 
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.email, NEW.phone, CONCAT('user_', NEW.id)),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(COALESCE(NEW.email, 'user'), '@', 1)),
    NEW.raw_user_meta_data->>'phone'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(public.profiles.full_name, EXCLUDED.full_name);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger to protect profile identity (prevent users from altering id/email)
CREATE OR REPLACE FUNCTION public.protect_profile_identity()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.platform_admins WHERE user_id = auth.uid()) THEN
    IF OLD.id IS DISTINCT FROM NEW.id OR OLD.email IS DISTINCT FROM NEW.email THEN
      RAISE EXCEPTION 'Modifying profile identity or email is strictly prohibited.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

REVOKE EXECUTE ON FUNCTION public.protect_profile_identity() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS tr_protect_profile ON public.profiles;
CREATE TRIGGER tr_protect_profile
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_identity();

-- ====================================================================
-- 5. BRANCH TENANCY INTEGRITY TRIGGER
-- ====================================================================
CREATE OR REPLACE FUNCTION public.verify_branch_restaurant_match()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.branch_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.branches 
      WHERE id = NEW.branch_id AND restaurant_id = NEW.restaurant_id
    ) THEN
      RAISE EXCEPTION 'Cross-restaurant branch assignment is strictly prohibited.';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

REVOKE EXECUTE ON FUNCTION public.verify_branch_restaurant_match() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS tr_verify_branch_match ON public.restaurant_members;
CREATE TRIGGER tr_verify_branch_match
  BEFORE INSERT OR UPDATE ON public.restaurant_members
  FOR EACH ROW EXECUTE FUNCTION public.verify_branch_restaurant_match();

-- ====================================================================
-- 6. RESTAURANT MEMBER ROLE ESCALATION PROTECTION TRIGGER
-- ====================================================================
CREATE OR REPLACE FUNCTION public.protect_member_role()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  -- Prevent assignment of platform_owner role through restaurant membership tables
  IF NEW.role = 'platform_owner'::public.user_role THEN
    RAISE EXCEPTION 'Assigning platform_owner role via restaurant members is prohibited.';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.platform_admins WHERE user_id = auth.uid()) THEN
    -- If updater is not platform owner, ensure they cannot change restaurant_id or user_id of existing membership
    IF TG_OP = 'UPDATE' THEN
      IF OLD.restaurant_id IS DISTINCT FROM NEW.restaurant_id OR OLD.user_id IS DISTINCT FROM NEW.user_id THEN
        RAISE EXCEPTION 'Changing membership tenant or user identity is prohibited.';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

REVOKE EXECUTE ON FUNCTION public.protect_member_role() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS tr_protect_member_role ON public.restaurant_members;
CREATE TRIGGER tr_protect_member_role
  BEFORE INSERT OR UPDATE ON public.restaurant_members
  FOR EACH ROW EXECUTE FUNCTION public.protect_member_role();

-- ====================================================================
-- 7. SECURE SERVER-SIDE RESTAURANT ONBOARDING FUNCTION
-- ====================================================================
CREATE OR REPLACE FUNCTION public.onboard_new_restaurant(
    p_restaurant_name TEXT,
    p_slug TEXT,
    p_owner_user_id UUID,
    p_plan_id UUID,
    p_branch_name TEXT DEFAULT 'Main Branch',
    p_city TEXT DEFAULT 'Riyadh'
)
RETURNS UUID
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_restaurant_id UUID;
    v_branch_id UUID;
    v_is_admin BOOLEAN;
    v_plan_exists BOOLEAN;
BEGIN
    -- Validate plan existence
    SELECT EXISTS (SELECT 1 FROM public.subscription_plans WHERE id = p_plan_id) INTO v_plan_exists;
    IF NOT v_plan_exists THEN
        RAISE EXCEPTION 'Invalid subscription plan specified.';
    END IF;

    -- Check authorization: caller must be platform owner OR onboarding their own restaurant as owner
    SELECT public.is_platform_owner() INTO v_is_admin;
    
    IF NOT v_is_admin AND auth.uid() IS DISTINCT FROM p_owner_user_id THEN
        RAISE EXCEPTION 'Unauthorized to onboard restaurant for another user identity.';
    END IF;

    -- 1. Create Restaurant
    INSERT INTO public.restaurants (name, slug, currency, is_vat_registered, tax_rate)
    VALUES (p_restaurant_name, p_slug, 'SAR', FALSE, 15.00)
    RETURNING id INTO v_restaurant_id;

    -- 2. Create Initial Branch
    INSERT INTO public.branches (restaurant_id, name, city)
    VALUES (v_restaurant_id, p_branch_name, p_city)
    RETURNING id INTO v_branch_id;

    -- 3. Assign Restaurant Owner Member (with branch scope)
    INSERT INTO public.restaurant_members (restaurant_id, user_id, branch_id, role)
    VALUES (v_restaurant_id, p_owner_user_id, v_branch_id, 'restaurant_owner');

    -- 4. Create Restaurant Settings
    INSERT INTO public.restaurant_settings (restaurant_id, allow_dine_in_qr, allow_takeaway)
    VALUES (v_restaurant_id, TRUE, TRUE);

    -- 5. Create Subscription Record
    INSERT INTO public.subscriptions (restaurant_id, plan_id, status, current_period_end)
    VALUES (
        v_restaurant_id, 
        p_plan_id, 
        'active', 
        NOW() + INTERVAL '30 days'
    );

    -- 6. Insert Audit Log securely
    INSERT INTO public.audit_logs (restaurant_id, user_id, action, details)
    VALUES (
        v_restaurant_id, 
        COALESCE(auth.uid(), p_owner_user_id), 
        'RESTAURANT_ONBOARDED', 
        jsonb_build_object('restaurant_name', p_restaurant_name, 'slug', p_slug)
    );

    RETURN v_restaurant_id;
END;
$$ LANGUAGE plpgsql;

-- ====================================================================
-- 8. SECURE AUDIT LOGGING FUNCTION (Exclusive Server-Side Insertion)
-- ====================================================================
CREATE OR REPLACE FUNCTION public.log_audit_event(
    p_restaurant_id UUID,
    p_action TEXT,
    p_details JSONB DEFAULT '{}'::jsonb
)
RETURNS VOID
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NOT public.is_platform_owner() AND NOT public.is_restaurant_member(p_restaurant_id) THEN
    RAISE EXCEPTION 'Unauthorized to log audit event for this restaurant.';
  END IF;

  INSERT INTO public.audit_logs (restaurant_id, user_id, action, details)
  VALUES (p_restaurant_id, auth.uid(), p_action, p_details);
END;
$$ LANGUAGE plpgsql;

-- ====================================================================
-- 9. ROW LEVEL SECURITY (RLS) ACTIVATION & SECURE FUNCTIONS
-- ====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurant_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Secure Helper: Check if caller is platform owner
CREATE OR REPLACE FUNCTION public.is_platform_owner()
RETURNS BOOLEAN
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.platform_admins WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql;

-- Secure Helper: Check if caller is member of restaurant
CREATE OR REPLACE FUNCTION public.is_restaurant_member(res_id UUID)
RETURNS BOOLEAN
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.restaurant_members 
    WHERE restaurant_id = res_id AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql;

-- Secure Helper: Check if caller has specific roles in restaurant
CREATE OR REPLACE FUNCTION public.has_restaurant_role(res_id UUID, allowed_roles public.user_role[])
RETURNS BOOLEAN
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.restaurant_members 
    WHERE restaurant_id = res_id AND user_id = auth.uid() AND role = ANY(allowed_roles)
  );
END;
$$ LANGUAGE plpgsql;

-- Secure Helper: Branch-level access enforcement (NULL branch_id does NOT grant unrestricted branch access)
CREATE OR REPLACE FUNCTION public.user_can_access_branch(b_id UUID)
RETURNS BOOLEAN
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_res_id UUID;
    v_role public.user_role;
    v_branch_id UUID;
BEGIN
  IF public.is_platform_owner() THEN
    RETURN TRUE;
  END IF;

  SELECT restaurant_id, role, branch_id INTO v_res_id, v_role, v_branch_id
  FROM public.restaurant_members
  WHERE user_id = auth.uid()
    AND restaurant_id = (SELECT restaurant_id FROM public.branches WHERE id = b_id);

  IF NOT FOUND THEN
    RETURN FALSE;
  END IF;

  -- Restaurant owners have full access across all branches in their restaurant
  IF v_role = 'restaurant_owner' THEN
    RETURN TRUE;
  END IF;

  -- Branch managers and staff must have branch_id explicitly matching b_id
  IF v_branch_id = b_id THEN
    RETURN TRUE;
  END IF;

  RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- Revoke execution privileges from PUBLIC/anon on all security functions
REVOKE EXECUTE ON FUNCTION public.is_platform_owner() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_restaurant_member(UUID) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.has_restaurant_role(UUID, public.user_role[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.user_can_access_branch(UUID) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.onboard_new_restaurant(TEXT, TEXT, UUID, UUID, TEXT, TEXT) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.log_audit_event(UUID, TEXT, JSONB) FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION public.is_platform_owner() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_restaurant_member(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_restaurant_role(UUID, public.user_role[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.user_can_access_branch(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.onboard_new_restaurant(TEXT, TEXT, UUID, UUID, TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION public.log_audit_event(UUID, TEXT, JSONB) TO authenticated;

-- ====================================================================
-- 10. EXPLICIT TABLE-LEVEL GRANTS AND REVOCATIONS
-- ====================================================================
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;

-- Audit logs security: strictly block direct client mutations, allow only SELECT under RLS
REVOKE INSERT, UPDATE, DELETE ON public.audit_logs FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.audit_logs TO authenticated;

-- Grant specific public read access to subscription plans
GRANT SELECT ON public.subscription_plans TO anon, authenticated;

-- ====================================================================
-- 11. STRICT RLS POLICIES AUDIT & REFINEMENT
-- ====================================================================

-- Drop existing policies safely first
DROP POLICY IF EXISTS "profiles_select_policy" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_policy" ON public.profiles;
DROP POLICY IF EXISTS "platform_admins_select_policy" ON public.platform_admins;
DROP POLICY IF EXISTS "subscription_plans_select_policy" ON public.subscription_plans;
DROP POLICY IF EXISTS "subscription_plans_all_policy" ON public.subscription_plans;
DROP POLICY IF EXISTS "restaurants_select_policy" ON public.restaurants;
DROP POLICY IF EXISTS "restaurants_update_policy" ON public.restaurants;
DROP POLICY IF EXISTS "branches_select_policy" ON public.branches;
DROP POLICY IF EXISTS "branches_insert_policy" ON public.branches;
DROP POLICY IF EXISTS "branches_update_policy" ON public.branches;
DROP POLICY IF EXISTS "branches_delete_policy" ON public.branches;
DROP POLICY IF EXISTS "restaurant_members_select_policy" ON public.restaurant_members;
DROP POLICY IF EXISTS "restaurant_members_insert_policy" ON public.restaurant_members;
DROP POLICY IF EXISTS "restaurant_members_update_policy" ON public.restaurant_members;
DROP POLICY IF EXISTS "restaurant_members_delete_policy" ON public.restaurant_members;
DROP POLICY IF EXISTS "subscriptions_select_policy" ON public.subscriptions;
DROP POLICY IF EXISTS "subscriptions_all_policy" ON public.subscriptions;
DROP POLICY IF EXISTS "restaurant_settings_select_policy" ON public.restaurant_settings;
DROP POLICY IF EXISTS "restaurant_settings_all_policy" ON public.restaurant_settings;
DROP POLICY IF EXISTS "audit_logs_select_policy" ON public.audit_logs;
DROP POLICY IF EXISTS "audit_logs_insert_policy" ON public.audit_logs;

-- --------------------------------------------------------------------
-- TABLES: profiles
-- --------------------------------------------------------------------
CREATE POLICY "profiles_select_policy" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_platform_owner());

CREATE POLICY "profiles_update_policy" ON public.profiles
    FOR UPDATE USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- --------------------------------------------------------------------
-- TABLES: platform_admins
-- --------------------------------------------------------------------
CREATE POLICY "platform_admins_select_policy" ON public.platform_admins
    FOR SELECT USING (public.is_platform_owner());

-- --------------------------------------------------------------------
-- TABLES: subscription_plans
-- --------------------------------------------------------------------
CREATE POLICY "subscription_plans_select_policy" ON public.subscription_plans
    FOR SELECT USING (TRUE);

CREATE POLICY "subscription_plans_all_policy" ON public.subscription_plans
    FOR ALL USING (public.is_platform_owner())
    WITH CHECK (public.is_platform_owner());

-- --------------------------------------------------------------------
-- TABLES: restaurants
-- --------------------------------------------------------------------
CREATE POLICY "restaurants_select_policy" ON public.restaurants
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(id));

CREATE POLICY "restaurants_update_policy" ON public.restaurants
    FOR UPDATE USING (
        public.is_platform_owner() OR 
        public.has_restaurant_role(id, ARRAY['restaurant_owner']::public.user_role[])
    )
    WITH CHECK (
        public.is_platform_owner() OR 
        public.has_restaurant_role(id, ARRAY['restaurant_owner']::public.user_role[])
    );

-- --------------------------------------------------------------------
-- TABLES: branches
-- --------------------------------------------------------------------
CREATE POLICY "branches_select_policy" ON public.branches
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "branches_insert_policy" ON public.branches
    FOR INSERT WITH CHECK (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    );

CREATE POLICY "branches_update_policy" ON public.branches
    FOR UPDATE USING (
        public.is_platform_owner() OR 
        (public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner', 'branch_manager']::public.user_role[]) AND
         public.user_can_access_branch(id))
    )
    WITH CHECK (
        public.is_platform_owner() OR 
        (public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner', 'branch_manager']::public.user_role[]) AND
         public.user_can_access_branch(id))
    );

CREATE POLICY "branches_delete_policy" ON public.branches
    FOR DELETE USING (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    );

-- --------------------------------------------------------------------
-- TABLES: restaurant_members
-- --------------------------------------------------------------------
CREATE POLICY "restaurant_members_select_policy" ON public.restaurant_members
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "restaurant_members_insert_policy" ON public.restaurant_members
    FOR INSERT WITH CHECK (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    );

CREATE POLICY "restaurant_members_update_policy" ON public.restaurant_members
    FOR UPDATE USING (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    )
    WITH CHECK (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    );

CREATE POLICY "restaurant_members_delete_policy" ON public.restaurant_members
    FOR DELETE USING (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner']::public.user_role[])
    );

-- --------------------------------------------------------------------
-- TABLES: subscriptions
-- --------------------------------------------------------------------
CREATE POLICY "subscriptions_select_policy" ON public.subscriptions
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "subscriptions_all_policy" ON public.subscriptions
    FOR ALL USING (public.is_platform_owner())
    WITH CHECK (public.is_platform_owner());

-- --------------------------------------------------------------------
-- TABLES: restaurant_settings
-- --------------------------------------------------------------------
CREATE POLICY "restaurant_settings_select_policy" ON public.restaurant_settings
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "restaurant_settings_all_policy" ON public.restaurant_settings
    FOR ALL USING (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner', 'branch_manager']::public.user_role[])
    )
    WITH CHECK (
        public.is_platform_owner() OR 
        public.has_restaurant_role(restaurant_id, ARRAY['restaurant_owner', 'branch_manager']::public.user_role[])
    );

-- --------------------------------------------------------------------
-- TABLES: audit_logs (Immutable to authenticated users, insertable only via secure function)
-- --------------------------------------------------------------------
CREATE POLICY "audit_logs_select_policy" ON public.audit_logs
    FOR SELECT USING (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "audit_logs_insert_policy" ON public.audit_logs
    FOR INSERT WITH CHECK (public.is_platform_owner() OR public.is_restaurant_member(restaurant_id));
