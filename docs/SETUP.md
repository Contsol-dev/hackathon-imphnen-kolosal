# Setup Guide

Panduan lengkap untuk setup project Next.js + Supabase.

## Prerequisites

Pastikan sudah install:
- **Node.js 18+**: `node --version`
- **npm atau yarn**: `npm --version`
- **Supabase CLI**: `npm install -g supabase`
- **Docker Desktop**: Untuk local Supabase development

## Step-by-Step Setup

### 1. Clone & Install

```bash
# Install dependencies
npm install

# Atau dengan yarn
yarn install
```

### 2. Environment Variables

```bash
# Copy example file
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_local_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_local_service_role_key
```

### 3. Start Supabase Local

```bash
# Initialize Supabase (first time only)
supabase init

# Start local Supabase
supabase start
```

**Output akan menampilkan credentials:**
```
API URL: http://localhost:54321
anon key: eyJhbGc...
service_role key: eyJhbGc...
```

Copy credentials ini ke `.env.local`

### 4. Run Database Migrations

```bash
# Apply migrations
supabase db reset
```

Ini akan:
- Create tables
- Setup Row Level Security (RLS)
- Insert seed data (jika ada)

### 5. Start Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## 🧪 Testing Edge Functions Locally

```bash
# Serve a specific function
supabase functions serve example-function

# Test with curl
curl -i --location --request POST 'http://localhost:54321/functions/v1/example-function' \
  --header 'Content-Type: application/json' \
  --data '{"name":"John"}'
```

## 🚀 Production Deployment

### Deploy to Vercel + Supabase Cloud

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create new project
   - Copy production credentials

2. **Link Local to Remote**
   ```bash
   supabase link --project-ref your-project-ref
   ```

3. **Push Database**
   ```bash
   supabase db push
   ```

4. **Deploy Edge Functions**
   ```bash
   supabase functions deploy example-function
   ```

5. **Deploy to Vercel**
   ```bash
   vercel
   ```

   Add environment variables di Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## 🔧 Troubleshooting

### Supabase tidak start
```bash
# Check Docker is running
docker ps

# Reset Supabase
supabase stop
supabase start
```

### Migration errors
```bash
# Reset database
supabase db reset

# Or push specific migration
supabase db push
```

### Port already in use
```bash
# Stop Supabase
supabase stop

# Change ports in supabase/config.toml
[api]
port = 54322  # Change this
```

## 📱 Generate Database Types

Setiap kali schema berubah:

```bash
# Generate TypeScript types
supabase gen types typescript --local > src/types/database.ts
```

## 🔐 Security Checklist

- [ ] `.env.local` ada di `.gitignore`
- [ ] Service role key TIDAK pernah di commit
- [ ] RLS policies enabled di semua tables
- [ ] CORS configured di edge functions
- [ ] Authentication required untuk protected routes

## Next Steps

- Baca [Frontend Guide](./FRONTEND.md) untuk frontend development
- Baca [Backend Guide](./BACKEND.md) untuk backend development
- Baca [API Documentation](./API.md) untuk API reference
