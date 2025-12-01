/**
 * FRONTEND HOOK - Data Fetching Hook
 * 
 * Generic hook for fetching data from Supabase with loading and error states.
 * 
 * Usage:
 * const { data, loading, error, refetch } = useQuery('users', (supabase) => 
 *   supabase.from('users').select('*')
 * );
 */

'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSupabase } from './useSupabase';

interface UseQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useQuery<T>(
  key: string,
  queryFn: (supabase: ReturnType<typeof useSupabase>) => Promise<any>
): UseQueryResult<T> {
  const supabase = useSupabase();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await queryFn(supabase);
      
      if (result.error) {
        setError(result.error.message);
      } else {
        setData(result.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, [supabase, key]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  };
}
