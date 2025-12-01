/**
 * BACKEND SERVICE - API Service
 * 
 * Generic service for common API operations.
 * Provides reusable methods for CRUD operations.
 */

import { createServerClient } from '@/lib/supabase/server';
import { supabaseAdmin } from '@/lib/supabase/admin';

export class ApiService {
  /**
   * Fetch data from a table with optional filters
   */
  static async fetchData<T>(
    table: string,
    options?: {
      select?: string;
      filter?: Record<string, any>;
      orderBy?: { column: string; ascending?: boolean };
      limit?: number;
      useAdmin?: boolean;
    }
  ): Promise<{ data: T[] | null; error: string | null }> {
    const client = options?.useAdmin ? supabaseAdmin : createServerClient();
    
    let query = client.from(table).select(options?.select || '*');

    // Apply filters
    if (options?.filter) {
      Object.entries(options.filter).forEach(([key, value]) => {
        query = query.eq(key, value);
      });
    }

    // Apply ordering
    if (options?.orderBy) {
      query = query.order(options.orderBy.column, {
        ascending: options.orderBy.ascending ?? true,
      });
    }

    // Apply limit
    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as T[], error: null };
  }

  /**
   * Insert data into a table
   */
  static async insertData<T>(
    table: string,
    data: any,
    useAdmin = false
  ): Promise<{ data: T | null; error: string | null }> {
    const client = useAdmin ? supabaseAdmin : createServerClient();

    const { data: result, error } = await client
      .from(table)
      .insert(data)
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: result as T, error: null };
  }

  /**
   * Update data in a table
   */
  static async updateData<T>(
    table: string,
    id: string,
    updates: any,
    useAdmin = false
  ): Promise<{ data: T | null; error: string | null }> {
    const client = useAdmin ? supabaseAdmin : createServerClient();

    const { data, error } = await client
      .from(table)
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data: data as T, error: null };
  }

  /**
   * Delete data from a table
   */
  static async deleteData(
    table: string,
    id: string,
    useAdmin = false
  ): Promise<{ success: boolean; error: string | null }> {
    const client = useAdmin ? supabaseAdmin : createServerClient();

    const { error } = await client.from(table).delete().eq('id', id);

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  }
}
