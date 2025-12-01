/**
 * BACKEND API ROUTE - Protected Example
 * 
 * Example of a protected API route that requires authentication.
 * The middleware will check for authentication before this handler runs.
 * 
 * Endpoint:
 * - GET /api/protected/profile - Get current user's profile
 */

import { NextRequest } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response';

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient();
    
    // Get the authenticated user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return errorResponse('Unauthorized', 401);
    }

    // Fetch user profile from database
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      return errorResponse(profileError.message);
    }

    return successResponse({
      user,
      profile,
    });
  } catch (error) {
    return serverErrorResponse(error);
  }
}
