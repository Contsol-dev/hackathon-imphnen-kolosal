# Next.js + Supabase Fullstack Project

Template project untuk hackathon dengan Next.js dan Supabase Edge Functions.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (20 Recommended) dan npm/yarn
- Supabase CLI: `npm install -g supabase`
- Docker Desktop (untuk Supabase local development)

### Node Upgrade
1. **Install nvm if you don't have it**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. **Restart terminal, then install Node 20**
   ```bash
   nvm install 20
   ```

3. **Use Node 20**
   ```bash
   nvm use 20
   ```

### Installation

1. **Clone dan install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` dengan Supabase credentials Anda.

3. **Start Supabase local development**
   ```bash
   supabase start
   ```
   Simpan credentials yang muncul (API URL dan anon key).

4. **Run development server**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── src/
│   ├── app/                    # 🎨 FRONTEND - Next.js App Router
│   │   ├── page.tsx           # Pages dan routing
│   │   ├── layout.tsx         # Layout components
│   │   └── api/               # ⚙️ BACKEND - API Routes
│   │
│   ├── components/            # 🎨 FRONTEND - React Components
│   │   ├── ui/                # Base UI components (Button, Input, dll)
│   │   └── shared/            # Shared components (Header, Footer)
│   │
│   ├── hooks/                 # 🎨 FRONTEND - Custom React Hooks
│   │   ├── useAuth.ts         # Authentication hook
│   │   ├── useSupabase.ts     # Supabase client hook
│   │   └── useQuery.ts        # Data fetching hook
│   │
│   ├── lib/                   # 🔧 SHARED - Utilities
│   │   ├── supabase/
│   │   │   ├── client.ts      # 🎨 Frontend Supabase client
│   │   │   ├── server.ts      # ⚙️ Backend Supabase server client
│   │   │   └── admin.ts       # ⚙️ Backend Admin client (bypasses RLS)
│   │   ├── utils.ts           # Utility functions
│   │   └── api-response.ts    # API response helpers
│   │
│   ├── services/              # ⚙️ BACKEND - Business Logic
│   │   ├── auth.service.ts    # Authentication service
│   │   └── api.service.ts     # Generic API service
│   │
│   ├── types/                 # 🔧 SHARED - TypeScript Types
│   │   ├── index.ts           # Shared types
│   │   └── database.ts        # Database schema types
│   │
│   ├── middleware.ts          # ⚙️ BACKEND - Route protection
│   └── env.d.ts              # Environment variable types
│
├── supabase/                  # ⚙️ BACKEND - Supabase Configuration
│   ├── functions/             # Edge Functions (serverless)
│   │   └── example-function/
│   ├── migrations/            # Database migrations
│   └── config.toml           # Supabase config
│
└── docs/                      # 📚 Documentation
    ├── SETUP.md              # Setup guide
    ├── FRONTEND.md           # Frontend documentation
    ├── BACKEND.md            # Backend documentation
    └── API.md                # API documentation
```

## 👥 Team Responsibilities

### 🎨 Frontend Team
**Files yang dikerjakan:**
- `src/app/**/*.tsx` - Pages dan layouts
- `src/components/**` - UI components
- `src/hooks/**` - Custom React hooks
- `src/lib/supabase/client.ts` - Client-side Supabase operations

**What you can do:**
- Membuat pages dan routing
- Membuat UI components
- Handle client-side state
- Fetch data menggunakan hooks
- Authentication UI (login, register)

**Tools & Hooks:**
```typescript
// Use Supabase client
import { useSupabase } from '@/hooks/useSupabase';
const supabase = useSupabase();

// Use authentication
import { useAuth } from '@/hooks/useAuth';
const { user, signIn, signOut } = useAuth();

// Fetch data
import { useQuery } from '@/hooks/useQuery';
const { data, loading } = useQuery('users', (supabase) => 
  supabase.from('users').select('*')
);
```

### ⚙️ Backend Team
**Files yang dikerjakan:**
- `src/app/api/**` - API routes
- `src/services/**` - Business logic
- `src/lib/supabase/server.ts` - Server-side operations
- `src/lib/supabase/admin.ts` - Admin operations
- `src/middleware.ts` - Route protection
- `supabase/functions/**` - Edge functions
- `supabase/migrations/**` - Database migrations

**What you can do:**
- Membuat API endpoints
- Business logic di services
- Database operations
- Edge functions
- Database migrations & RLS policies

**Example API Route:**
```typescript
// src/app/api/example/route.ts
import { ApiService } from '@/services/api.service';
import { successResponse, errorResponse } from '@/lib/api-response';

export async function GET() {
  const { data, error } = await ApiService.fetchData('users');
  if (error) return errorResponse(error);
  return successResponse(data);
}
```

## 🛠️ Development Commands

```bash
# Development
npm run dev              # Start Next.js dev server
npm run build            # Build for production
npm run start            # Start production server

# Supabase
supabase start           # Start local Supabase
supabase stop            # Stop local Supabase
supabase db reset        # Reset database & run migrations
supabase db push         # Push local migrations to remote

# Edge Functions
supabase functions serve example-function  # Test locally
supabase functions deploy example-function # Deploy to production

# Code Quality
npm run lint             # Run ESLint
npm run format           # Format with Prettier
```

## 📚 Documentation

- [Setup Guide](./docs/SETUP.md) - Detailed setup instructions
- [Frontend Guide](./docs/FRONTEND.md) - Frontend development guide
- [Backend Guide](./docs/BACKEND.md) - Backend development guide  
- [API Documentation](./docs/API.md) - API endpoints reference

## 🔑 Environment Variables

```env
# Public (can be used in frontend)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Private (server-side only)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_DB_URL=your_db_url
```

## 🎯 Best Practices

1. **Frontend Team:**
   - Always use hooks untuk data fetching
   - Jangan pernah gunakan service role key di frontend
   - Gunakan `client.ts` untuk Supabase operations

2. **Backend Team:**
   - Pisahkan business logic ke services
   - Gunakan consistent API responses
   - Implement proper error handling
   - Test edge functions locally sebelum deploy

3. **Both Teams:**
   - Follow folder structure yang ada as panduan yah, tapi klo menurut kalian/ai ada yang better gas aja asal jalan ahahah
   - Update types di `src/types/database.ts` ketika schema berubah (misal pake database)
   - Dokumentasikan API endpoints baru
   - Commit dengan descriptive messages

## 🤝 Collaboration

- Frontend consume API dari `/api/*` endpoints
- Backend provide API yang documented
- Share types via `src/types/`
- Communicate schema changes
- Use feature branches

## 📝 License

MIT