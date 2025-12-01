/**
 * FRONTEND - Supabase Client
 * 
 * This client is used for client-side operations (React components, client components).
 * It uses the anon key which has Row Level Security (RLS) enforced.
 * 
 * Usage example:
 * import { supabase } from '@/lib/supabase/client';
 * const { data, error } = await supabase.from('users').select('*');
 */

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types/database';

export const createClient = () => {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
};

// Export a singleton instance for convenience
export const supabase = createClient();
