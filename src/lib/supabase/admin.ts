/**
 * BACKEND - Supabase Admin Client
 * 
 * This client uses the service role key and bypasses Row Level Security (RLS).
 * Use with EXTREME caution - only for admin operations and server-side logic.
 * NEVER expose this client to the frontend.
 * 
 * Usage example in API route:
 * import { supabaseAdmin } from '@/lib/supabase/admin';
 * const { data, error } = await supabaseAdmin.from('users').select('*');
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/types/database';

if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
}

export const supabaseAdmin = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);
