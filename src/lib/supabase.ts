import { createClient } from '@supabase/supabase-js';

// Database types (we'll expand these as we build)
export interface Business {
  id: string;
  name: string;
  description: string | null;
  category: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  image_url: string | null;
  rating: number;
  review_count: number;
  is_verified: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

// Create Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper functions for businesses
export async function getBusinesses(limit = 20) {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .limit(limit)
    .order('is_featured', { ascending: false })
    .order('rating', { ascending: false });

  if (error) throw error;
  return data as Business[];
}

export async function searchBusinesses(query: string) {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .or(`name.ilike.%${query}%,category.ilike.%${query}%,description.ilike.%${query}%`)
    .limit(20);

  if (error) throw error;
  return data as Business[];
}

export async function getBusinessById(id: string) {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data as Business;
}