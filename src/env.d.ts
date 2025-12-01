/**
 * Type definitions for environment variables
 * This provides TypeScript autocomplete and type safety for process.env
 */

declare namespace NodeJS {
  interface ProcessEnv {
    // Public environment variables (accessible on client-side)
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    NEXT_PUBLIC_APP_URL: string;

    // Private environment variables (server-side only)
    SUPABASE_SERVICE_ROLE_KEY: string;
    SUPABASE_DB_URL: string;

    // Next.js built-in
    NODE_ENV: 'development' | 'production' | 'test';
  }
}
