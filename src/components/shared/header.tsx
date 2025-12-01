/**
 * FRONTEND COMPONENT - Header
 * 
 * Main header component for the application.
 * Displays navigation and branding.
 */

import React from 'react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">
              Next.js + Supabase
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </a>
            <a href="/docs" className="text-gray-600 hover:text-gray-900">
              Docs
            </a>
            <a href="/api" className="text-gray-600 hover:text-gray-900">
              API
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              Login
            </Button>
            <Button variant="primary" size="sm">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}