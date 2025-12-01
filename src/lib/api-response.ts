/**
 * SHARED UTILITY - API Response Helpers
 * 
 * Standard response format for API routes.
 * Use these helpers to maintain consistent API responses across the backend.
 */

import { NextResponse } from 'next/server';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export function successResponse<T>(data: T, message?: string) {
  return NextResponse.json({
    success: true,
    data,
    message,
  } as ApiResponse<T>);
}

export function errorResponse(error: string, status: number = 400) {
  return NextResponse.json(
    {
      success: false,
      error,
    } as ApiResponse,
    { status }
  );
}

export function serverErrorResponse(error: unknown) {
  console.error('Server error:', error);
  return NextResponse.json(
    {
      success: false,
      error: 'Internal server error',
    } as ApiResponse,
    { status: 500 }
  );
}
