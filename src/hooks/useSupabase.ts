/**
 * FRONTEND HOOK - Supabase Client Hook
 * 
 * React hook to get a Supabase client instance.
 * This ensures a consistent client across your component tree.
 * 
 * Usage:
 * const supabase = useSupabase();
 * const { data } = await supabase.from('users').select('*');
 */

'use client';

import { useMemo } from 'react';
import { createClient } from '@/lib/supabase/client';

export function useSupabase() {
  return useMemo(() => createClient(), []);
}
