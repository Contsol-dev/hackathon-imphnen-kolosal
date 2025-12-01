/**
 * BACKEND - Supabase Edge Function Example
 * 
 * This is an example edge function that demonstrates:
 * - CORS handling
 * - Request parsing
 * - Database operations
 * - Error handling
 * 
 * Deploy with: supabase functions deploy example-function
 * Test locally: supabase functions serve example-function
 */

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Initialize Supabase client
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Get the authenticated user
    const {
      data: { user },
    } = await supabaseClient.auth.getUser();

    // Parse request body
    const { name } = await req.json();

    // Example: Query the database
    const { data, error } = await supabaseClient
      .from('users')
      .select('*')
      .limit(10);

    if (error) throw error;

    // Return response
    return new Response(
      JSON.stringify({
        message: `Hello ${name || 'World'} from Edge Function!`,
        user: user?.email,
        data,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});