/**
 * BACKEND API ROUTE - User by ID Endpoint
 * 
 * Example API route for managing a specific user.
 * 
 * Endpoints:
 * - GET /api/users/[id] - Get user by ID
 * - PATCH /api/users/[id] - Update user
 * - DELETE /api/users/[id] - Delete user
 */

import { NextRequest } from 'next/server';
import { ApiService } from '@/services/api.service';
import { AuthService } from '@/services/auth.service';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response';

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/users/[id]
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { user, error } = await AuthService.getUserById(params.id);

    if (error) {
      return errorResponse(error, 404);
    }

    return successResponse(user);
  } catch (error) {
    return serverErrorResponse(error);
  }
}

// PATCH /api/users/[id]
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json();
    const { user, error } = await AuthService.updateUser(params.id, body);

    if (error) {
      return errorResponse(error);
    }

    return successResponse(user, 'User updated successfully');
  } catch (error) {
    return serverErrorResponse(error);
  }
}

// DELETE /api/users/[id]
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { success, error } = await AuthService.deleteUser(params.id);

    if (error) {
      return errorResponse(error);
    }

    return successResponse({ success }, 'User deleted successfully');
  } catch (error) {
    return serverErrorResponse(error);
  }
}
