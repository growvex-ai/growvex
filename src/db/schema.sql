-- ====================================================================
-- GROWVEX RESTAURANT SYSTEMS — PRODUCTION DATABASE SCHEMA & RLS
-- PostgreSQL / Supabase Migration
-- ====================================================================

-- 1. PROFILES (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. PLATFORM ADMINS (Growvex Super Admins)
CREATE TABLE IF NOT EXISTS public.platform_admins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. SUBSCRIPTION PLANS
CREATE TABLE IF NOT EXISTS public.subscription_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    price_sar NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    max_branches INTEGER NOT NULL DEFAULT 1,
    features JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. RESTAURANTS (Tenants)
CREATE TABLE IF NOT EXISTS public.restaurants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    currency TEXT NOT NULL DEFAULT 'SAR',
    tax_rate NUMERIC(5,2) NOT NULL DEFAULT 15.00, -- Standard Saudi VAT
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. BRANCHES
CREATE TABLE IF NOT EXISTS public.branches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT 'Riyadh',
    address TEXT,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. RESTAURANT MEMBERS (RBAC & Multi-Tenant Association)
CREATE TYPE public.user_role AS ENUM ('super_admin', 'owner', 'manager', 'cashier', 'kitchen');

CREATE TABLE IF NOT EXISTS public.restaurant_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
    role public.user_role NOT NULL DEFAULT 'cashier',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(restaurant_id, user_id)
);

-- 7. SUBSCRIPTIONS
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE NOT NULL UNIQUE,
    plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE RESTRICT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active', -- active, trialing, canceled, past_due
    current_period_end TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 8. RESTAURANT SETTINGS
CREATE TABLE IF NOT EXISTS public.restaurant_settings (
    restaurant_id UUID PRIMARY KEY REFERENCES public.restaurants(id) ON DELETE CASCADE,
    allow_dine_in_qr BOOLEAN DEFAULT TRUE NOT NULL,
    allow_takeaway BOOLEAN DEFAULT TRUE NOT NULL,
    receipt_header TEXT,
    receipt_footer TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 9. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    restaurant_id UUID REFERENCES public.restaurants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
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

-- Helper function: check if auth.uid() is Growvex Super Admin
CREATE OR REPLACE FUNCTION public.is_growvex_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.platform_admins WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function: check if auth.uid() is member of restaurant
CREATE OR REPLACE FUNCTION public.is_restaurant_member(res_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.restaurant_members 
    WHERE restaurant_id = res_id AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. PROFILES POLICIES
CREATE POLICY "Users can view their own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_growvex_admin());

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- 2. PLATFORM ADMINS POLICIES
CREATE POLICY "Super admins can view platform admins" ON public.platform_admins
    FOR SELECT USING (public.is_growvex_admin());

-- 3. SUBSCRIPTION PLANS POLICIES
CREATE POLICY "Anyone can view subscription plans" ON public.subscription_plans
    FOR SELECT USING (TRUE);

CREATE POLICY "Super admins can manage plans" ON public.subscription_plans
    FOR ALL USING (public.is_growvex_admin());

-- 4. RESTAURANTS POLICIES
CREATE POLICY "Members and super admins can view restaurants" ON public.restaurants
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(id));

CREATE POLICY "Owners and super admins can update restaurant" ON public.restaurants
    FOR UPDATE USING (
        public.is_growvex_admin() OR 
        EXISTS (SELECT 1 FROM public.restaurant_members WHERE restaurant_id = id AND user_id = auth.uid() AND role = 'owner')
    );

-- 5. BRANCHES POLICIES
CREATE POLICY "Members can view branches" ON public.branches
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "Owners/managers can manage branches" ON public.branches
    FOR ALL USING (
        public.is_growvex_admin() OR 
        EXISTS (SELECT 1 FROM public.restaurant_members WHERE restaurant_id = branches.restaurant_id AND user_id = auth.uid() AND role IN ('owner', 'manager'))
    );

-- 6. RESTAURANT MEMBERS POLICIES
CREATE POLICY "Members can view restaurant members" ON public.restaurant_members
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "Owners can manage members" ON public.restaurant_members
    FOR ALL USING (
        public.is_growvex_admin() OR 
        EXISTS (SELECT 1 FROM public.restaurant_members WHERE restaurant_id = restaurant_members.restaurant_id AND user_id = auth.uid() AND role = 'owner')
    );

-- 7. SUBSCRIPTIONS POLICIES
CREATE POLICY "Members can view subscriptions" ON public.subscriptions
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "Super admins can manage subscriptions" ON public.subscriptions
    FOR ALL USING (public.is_growvex_admin());

-- 8. RESTAURANT SETTINGS POLICIES
CREATE POLICY "Members can view restaurant settings" ON public.restaurant_settings
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(restaurant_id));

CREATE POLICY "Owners and managers can update settings" ON public.restaurant_settings
    FOR ALL USING (
        public.is_growvex_admin() OR 
        EXISTS (SELECT 1 FROM public.restaurant_members WHERE restaurant_id = restaurant_settings.restaurant_id AND user_id = auth.uid() AND role IN ('owner', 'manager'))
    );

-- 9. AUDIT LOGS POLICIES
CREATE POLICY "Members can view audit logs" ON public.audit_logs
    FOR SELECT USING (public.is_growvex_admin() OR public.is_restaurant_member(restaurant_id));
