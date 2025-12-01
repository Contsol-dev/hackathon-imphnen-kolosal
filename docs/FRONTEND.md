# Frontend Development Guide

Panduan untuk Frontend Team dalam mengembangkan UI dan client-side logic.

## 📂 Folder Structure Frontend

```
src/
├── app/              # Pages & Layouts (Next.js App Router)
├── components/       # React Components
│   ├── ui/          # Base components (Button, Input, Card)
│   └── shared/      # Shared components (Header, Footer)
└── hooks/           # Custom React Hooks
```

## 🎨 Component Development

### Creating a New Page

```tsx
// src/app/users/page.tsx
'use client';

import { useQuery } from '@/hooks/useQuery';
import { useSupabase } from '@/hooks/useSupabase';

export default function UsersPage() {
  const supabase = useSupabase();
  
  const { data: users, loading, error } = useQuery(
    'users',
    (supabase) => supabase.from('users').select('*')
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Users</h1>
      {users?.map((user) => (
        <div key={user.id}>{user.username}</div>
      ))}
    </div>
  );
}
```

### Creating UI Components

```tsx
// src/components/ui/card.tsx
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-lg border bg-white p-6 shadow-sm', className)}>
      {children}
    </div>
  );
}
```

## 🪝 Using Hooks

### 1. Authentication Hook

```tsx
import { useAuth } from '@/hooks/useAuth';

function LoginForm() {
  const { signIn, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await signIn(email, password);
    if (error) console.error(error);
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### 2. Data Fetching Hook

```tsx
import { useQuery } from '@/hooks/useQuery';

function UserList() {
  const { data, loading, error, refetch } = useQuery(
    'users',
    (supabase) => supabase.from('users').select('*').limit(10)
  );

  return (
    <div>
      <button onClick={refetch}>Refresh</button>
      {data?.map(user => <div key={user.id}>{user.name}</div>)}
    </div>
  );
}
```

### 3. Supabase Client Hook

```tsx
import { useSupabase } from '@/hooks/useSupabase';

function CreateUser() {
  const supabase = useSupabase();

  const handleCreate = async (userData) => {
    const { data, error } = await supabase
      .from('users')
      .insert(userData);
  };
}
```

## 🔄 Data Fetching Patterns

### Client-Side Fetching

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useSupabase } from '@/hooks/useSupabase';

export default function ClientPage() {
  const supabase = useSupabase();
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase.from('users').select('*');
      setData(data || []);
    }
    fetchData();
  }, []);

  return <div>{/* render data */}</div>;
}
```

### Using API Routes

```tsx
'use client';

import { useState, useEffect } from 'react';

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          setUsers(result.data);
        }
      });
  }, []);

  return <div>{/* render users */}</div>;
}
```

## 🎨 Styling with Tailwind

```tsx
import { cn } from '@/lib/utils';

export function Button({ variant = 'primary', children }) {
  return (
    <button
      className={cn(
        'px-4 py-2 rounded-lg font-medium transition-colors',
        variant === 'primary' && 'bg-blue-500 text-white hover:bg-blue-600',
        variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300'
      )}
    >
      {children}
    </button>
  );
}
```

## 🔐 Protected Routes

### Client-Side Protection

```tsx
'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) return <div>Loading...</div>;
  if (!user) return null;

  return <div>Protected Content</div>;
}
```

## 📝 Forms & Validation

```tsx
'use client';

import { useState } from 'react';
import { useSupabase } from '@/hooks/useSupabase';

export default function CreateUserForm() {
  const supabase = useSupabase();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate
    if (!formData.email || !formData.username) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    // Submit via API
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      // Success
      setFormData({ email: '', username: '' });
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="text-red-500">{error}</div>}
      
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        placeholder="Email"
      />
      
      <input
        type="text"
        value={formData.username}
        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
        placeholder="Username"
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
```

## 🚀 Best Practices

### 1. Always Use Client Directive
```tsx
'use client'; // At the top of files using hooks

import { useState } from 'react';
```

### 2. Error Handling
```tsx
const { data, error } = await supabase.from('users').select('*');

if (error) {
  console.error('Error:', error.message);
  // Show user-friendly message
  return;
}
```

### 3. Loading States
```tsx
const [loading, setLoading] = useState(false);

if (loading) {
  return <LoadingSpinner />;
}
```

### 4. Type Safety
```tsx
import type { Database } from '@/types/database';

type User = Database['public']['Tables']['users']['Row'];

const [users, setUsers] = useState<User[]>([]);
```

## 🔧 Available Utilities

```tsx
// Class name merger
import { cn } from '@/lib/utils';
className={cn('base-class', condition && 'conditional-class')}

// Supabase client
import { useSupabase } from '@/hooks/useSupabase';
const supabase = useSupabase();

// Authentication
import { useAuth } from '@/hooks/useAuth';
const { user, signIn, signOut } = useAuth();

// Data fetching
import { useQuery } from '@/hooks/useQuery';
const { data, loading, error, refetch } = useQuery(...);
```

## 📚 Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react)

## ⚠️ Important Notes

1. **NEVER** use `SUPABASE_SERVICE_ROLE_KEY` in frontend code
2. Always use `client.ts` for Supabase operations
3. Use hooks for state management
4. Keep components small and focused
5. Use TypeScript types from `src/types/database.ts`
