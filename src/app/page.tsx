import React from 'react';
import Header from '@/components/shared/header';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Next.js + Supabase Fullstack
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Template project untuk hackathon dengan Next.js dan Supabase Edge Functions
          </p>
          
          <div className="flex gap-4 justify-center mb-16">
            <Button variant="primary">
              Get Started
            </Button>
            <Button variant="secondary">
              View Docs
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-2xl font-bold mb-3">🎨 Frontend Team</h2>
              <ul className="space-y-2 text-gray-600">
                <li>• Pages & Layouts (src/app)</li>
                <li>• React Components (src/components)</li>
                <li>• Custom Hooks (src/hooks)</li>
                <li>• Client-side logic</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-2xl font-bold mb-3">⚙️ Backend Team</h2>
              <ul className="space-y-2 text-gray-600">
                <li>• API Routes (src/app/api)</li>
                <li>• Business Logic (src/services)</li>
                <li>• Edge Functions (supabase/functions)</li>
                <li>• Database Migrations</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              📚 Lihat <code className="bg-white px-2 py-1 rounded">docs/SETUP.md</code> untuk memulai development
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}