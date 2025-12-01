/**
 * BACKEND - Supabase Server Client
 * 
 * This client is used for server-side operations (API routes, server components, server actions).
 * It can use either the anon key (with RLS) or service role key (bypasses RLS).
 * 
 * Usage example in API route:
 * import { createServerClient } from '@/lib/supabase/server';
 * const supabase = createServerClient();
 * const { data, error } = await supabase.from('users').select('*');
 */

import { createServerClient as createSupabaseServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@/types/database';

/**
 * Creates a Supabase client for Server Components
 * This respects user authentication via cookies
 */
export const createServerClient = () => {
  const cookieStore = cookies();

  return createSupabaseServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          try {
            cookieStore.set({ name, value, ...options });
          } catch (error) {
            // Handle cookie errors in Server Components
          }
        },
        remove(name: string, options: any) {
          try {
            cookieStore.set({ name, value: '', ...options });
          } catch (error) {
            // Handle cookie errors in Server Components
          }
        },
      },
    }
  );
};
