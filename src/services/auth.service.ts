/**
 * BACKEND SERVICE - Authentication Service
 * 
 * Business logic for authentication operations.
 * Used by API routes and server components.
 * 
 * This layer separates business logic from API routes,
 * making it easier to test and maintain.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import type { Database } from '@/types/database';

type User = Database['public']['Tables']['users']['Row'];

export class AuthService {
  /**
   * Create a new user in the database
   */
  static async createUser(data: {
    id: string;
    email: string;
    username: string;
  }): Promise<{ user: User | null; error: string | null }> {
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .insert(data)
      .select()
      .single();

    if (error) {
      return { user: null, error: error.message };
    }

    return { user, error: null };
  }

  /**
   * Get user by ID
   */
  static async getUserById(id: string): Promise<{ user: User | null; error: string | null }> {
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      return { user: null, error: error.message };
    }

    return { user, error: null };
  }

  /**
   * Get user by email
   */
  static async getUserByEmail(email: string): Promise<{ user: User | null; error: string | null }> {
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      return { user: null, error: error.message };
    }

    return { user, error: null };
  }

  /**
   * Update user
   */
  static async updateUser(
    id: string,
    updates: Partial<User>
  ): Promise<{ user: User | null; error: string | null }> {
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return { user: null, error: error.message };
    }

    return { user, error: null };
  }

  /**
   * Delete user
   */
  static async deleteUser(id: string): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabaseAdmin
      .from('users')
      .delete()
      .eq('id', id);

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, error: null };
  }
}
