/**
 * BACKEND API ROUTE - Users Endpoint
 * 
 * Example API route for managing users.
 * Demonstrates how to use services and return consistent responses.
 * 
 * Endpoints:
 * - GET /api/users - Get all users
 * - POST /api/users - Create a new user
 */

import { NextRequest } from 'next/server';
import { ApiService } from '@/services/api.service';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response';
import type { Database } from '@/types/database';

type User = Database['public']['Tables']['users']['Row'];

// GET /api/users - Fetch all users
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');

    const { data, error } = await ApiService.fetchData<User>('users', {
      limit: limit ? parseInt(limit) : undefined,
      orderBy: { column: 'created_at', ascending: false },
    });

    if (error) {
      return errorResponse(error);
    }

    return successResponse(data);
  } catch (error) {
    return serverErrorResponse(error);
  }
}

// POST /api/users - Create a new user
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, username } = body;

    // Validate input
    if (!email || !username) {
      return errorResponse('Email and username are required', 400);
    }

    const { data, error } = await ApiService.insertData<User>('users', {
      email,
      username,
    });

    if (error) {
      return errorResponse(error);
    }

    return successResponse(data, 'User created successfully');
  } catch (error) {
    return serverErrorResponse(error);
  }
}
