import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  console.warn(
    'Supabase environment variables (VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY) are missing. Please configure them in your environment settings.'
  );
}

// Fallback to placeholder client if env vars are not set during initial build/preview
const finalUrl = supabaseUrl || 'https://placeholder-project.supabase.co';
const finalKey = supabasePublishableKey || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder';

export const supabase = createClient(finalUrl, finalKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type UserRole = 'super_admin' | 'owner' | 'manager' | 'cashier' | 'kitchen';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  created_at: string;
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  currency: string;
  tax_rate: number;
  created_at: string;
}

export interface Branch {
  id: string;
  restaurant_id: string;
  name: string;
  city: string;
  address: string;
  is_active: boolean;
}

export interface RestaurantMember {
  id: string;
  restaurant_id: string;
  user_id: string;
  role: UserRole;
  branch_id?: string;
}

export interface PlatformAdmin {
  id: string;
  user_id: string;
  created_at: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price_sar: number;
  max_branches: number;
  features: string[];
}

export interface Subscription {
  id: string;
  restaurant_id: string;
  plan_id: string;
  status: 'active' | 'trialing' | 'canceled' | 'past_due';
  current_period_end: string;
}

export interface RestaurantSettings {
  restaurant_id: string;
  allow_dine_in_qr: boolean;
  allow_takeaway: boolean;
  receipt_header?: string;
  receipt_footer?: string;
}
