# Backend Development Guide

Panduan untuk Backend Team dalam mengembangkan API, services, dan edge functions.

## 📂 Folder Structure Backend

```
src/
├── app/api/          # API Routes (REST endpoints)
├── services/         # Business Logic Layer
├── lib/
│   └── supabase/
│       ├── server.ts # Server-side client (respects RLS)
│       └── admin.ts  # Admin client (bypasses RLS)
└── middleware.ts     # Route protection & auth

supabase/
├── functions/        # Edge Functions (serverless)
└── migrations/       # Database migrations
```

## 🛣️ API Routes

### Creating an API Route

```typescript
// src/app/api/posts/route.ts
import { NextRequest } from 'next/server';
import { ApiService } from '@/services/api.service';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response';

// GET /api/posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');

    const { data, error } = await ApiService.fetchData('posts', {
      limit: limit ? parseInt(limit) : 10,
      orderBy: { column: 'created_at', ascending: false },
    });

    if (error) return errorResponse(error);
    return successResponse(data);
  } catch (error) {
    return serverErrorResponse(error);
  }
}

// POST /api/posts
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content } = body;

    if (!title || !content) {
      return errorResponse('Title and content are required', 400);
    }

    const { data, error } = await ApiService.insertData('posts', {
      title,
      content,
    });

    if (error) return errorResponse(error);
    return successResponse(data, 'Post created successfully');
  } catch (error) {
    return serverErrorResponse(error);
  }
}
```

### Dynamic Routes

```typescript
// src/app/api/posts/[id]/route.ts
import { NextRequest } from 'next/server';

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = params;
  // Handle GET /api/posts/[id]
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  // Handle PATCH /api/posts/[id]
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  // Handle DELETE /api/posts/[id]
}
```

### Protected API Routes

```typescript
// src/app/api/protected/data/route.ts
import { createServerClient } from '@/lib/supabase/server';
import { errorResponse, successResponse } from '@/lib/api-response';

export async function GET() {
  const supabase = createServerClient();
  
  // Get authenticated user
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return errorResponse('Unauthorized', 401);
  }

  // User is authenticated, proceed with logic
  const { data } = await supabase
    .from('user_data')
    .select('*')
    .eq('user_id', user.id);

  return successResponse(data);
}
```

## 🔧 Services Layer

Services contain reusable business logic.

### Creating a Service

```typescript
// src/services/post.service.ts
import { supabaseAdmin } from '@/lib/supabase/admin';
import type { Database } from '@/types/database';

type Post = Database['public']['Tables']['posts']['Row'];

export class PostService {
  static async getAllPosts(limit = 10): Promise<{ posts: Post[] | null; error: string | null }> {
    const { data, error } = await supabaseAdmin
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) return { posts: null, error: error.message };
    return { posts: data, error: null };
  }

  static async createPost(postData: {
    title: string;
    content: string;
    author_id: string;
  }): Promise<{ post: Post | null; error: string | null }> {
    const { data, error } = await supabaseAdmin
      .from('posts')
      .insert(postData)
      .select()
      .single();

    if (error) return { post: null, error: error.message };
    return { post: data, error: null };
  }

  static async updatePost(
    id: string,
    updates: Partial<Post>
  ): Promise<{ post: Post | null; error: string | null }> {
    const { data, error } = await supabaseAdmin
      .from('posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return { post: null, error: error.message };
    return { post: data, error: null };
  }

  static async deletePost(id: string): Promise<{ success: boolean; error: string | null }> {
    const { error } = await supabaseAdmin
      .from('posts')
      .delete()
      .eq('id', id);

    if (error) return { success: false, error: error.message };
    return { success: true, error: null };
  }
}
```

### Using Services in API Routes

```typescript
// src/app/api/posts/route.ts
import { PostService } from '@/services/post.service';
import { successResponse, errorResponse } from '@/lib/api-response';

export async function GET() {
  const { posts, error } = await PostService.getAllPosts(20);
  
  if (error) return errorResponse(error);
  return successResponse(posts);
}
```

## 🚀 Edge Functions

Edge functions run on Deno runtime at the edge (serverless).

### Creating an Edge Function

```typescript
// supabase/functions/send-email/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Get authenticated user
    const { data: { user } } = await supabaseClient.auth.getUser();
    
    if (!user) {
      throw new Error('Unauthorized');
    }

    // Parse request
    const { email, subject, message } = await req.json();

    // Your logic here
    console.log('Sending email to:', email);

    return new Response(
      JSON.stringify({ success: true, message: 'Email sent' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    );
  }
});
```

### Testing Edge Functions Locally

```bash
# Serve function locally
supabase functions serve send-email

# Test with curl
curl -i --location --request POST 'http://localhost:54321/functions/v1/send-email' \
  --header 'Authorization: Bearer YOUR_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{
    "email": "test@example.com",
    "subject": "Hello",
    "message": "Test message"
  }'
```

### Deploying Edge Functions

```bash
# Deploy single function
supabase functions deploy send-email

# Deploy all functions
supabase functions deploy
```

## 🗄️ Database Migrations

### Creating a Migration

```sql
-- supabase/migrations/20241201000001_create_posts_table.sql

CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes
CREATE INDEX idx_posts_author_id ON public.posts(author_id);
CREATE INDEX idx_posts_created_at ON public.posts(created_at DESC);

-- Enable RLS
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Anyone can view posts"
  ON public.posts FOR SELECT
  USING (true);

CREATE POLICY "Users can create their own posts"
  ON public.posts FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Users can update their own posts"
  ON public.posts FOR UPDATE
  USING (auth.uid() = author_id);

CREATE POLICY "Users can delete their own posts"
  ON public.posts FOR DELETE
  USING (auth.uid() = author_id);

-- Updated at trigger
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.posts
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
```

### Running Migrations

```bash
# Local development
supabase db reset  # Reset and apply all migrations

# Production
supabase db push   # Push migrations to remote
```

### Generating Types from Schema

```bash
# Generate TypeScript types
supabase gen types typescript --local > src/types/database.ts
```

## 🔐 Middleware

Protect routes and handle authentication.

```typescript
// src/middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // Protect API routes
  if (request.nextUrl.pathname.startsWith('/api/protected') && !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

## 🧪 Testing

### Testing API Routes

```typescript
// __tests__/api/users.test.ts
import { GET, POST } from '@/app/api/users/route';

describe('/api/users', () => {
  it('should return users', async () => {
    const req = new Request('http://localhost:3000/api/users');
    const response = await GET(req);
    const data = await response.json();
    
    expect(data.success).toBe(true);
    expect(Array.isArray(data.data)).toBe(true);
  });
});
```

## 📋 Best Practices

1. **Separation of Concerns**
   - API routes handle HTTP logic
   - Services handle business logic
   - Keep routes thin, services thick

2. **Error Handling**
   ```typescript
   try {
     const { data, error } = await service.method();
     if (error) return errorResponse(error);
     return successResponse(data);
   } catch (error) {
     return serverErrorResponse(error);
   }
   ```

3. **Type Safety**
   ```typescript
   import type { Database } from '@/types/database';
   type User = Database['public']['Tables']['users']['Row'];
   ```

4. **Authentication**
   - Use `createServerClient()` for user-scoped operations (respects RLS)
   - Use `supabaseAdmin` only when you need to bypass RLS
   - Always validate user authentication in protected routes

5. **Response Format**
   ```typescript
   // Success
   { success: true, data: {...}, message: "..." }
   
   // Error
   { success: false, error: "Error message" }
   ```

## 🔧 Available Tools

```typescript
// Supabase clients
import { createServerClient } from '@/lib/supabase/server';  // Respects RLS
import { supabaseAdmin } from '@/lib/supabase/admin';        // Bypasses RLS

// Response helpers
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/api-response';

// Services
import { ApiService } from '@/services/api.service';
import { AuthService } from '@/services/auth.service';
```

## 📚 Resources

- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security)
- [Deno Runtime](https://deno.land/manual)

## ⚠️ Security Checklist

- [ ] Enable RLS on all tables
- [ ] Create proper RLS policies
- [ ] Validate all user inputs
- [ ] Use parameterized queries
- [ ] Never expose service role key to frontend
- [ ] Handle errors gracefully without exposing internals
- [ ] Implement rate limiting for sensitive endpoints
- [ ] Validate authentication in protected routes
