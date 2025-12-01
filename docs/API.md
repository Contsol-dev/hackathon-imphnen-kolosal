# API Documentation

Dokumentasi lengkap untuk semua API endpoints yang tersedia.

## Base URL

```
Local: http://localhost:3000/api
Production: https://your-domain.com/api
```

## Response Format

Semua API responses menggunakan format yang konsisten:

### Success Response
```json
{
  "success": true,
  "data": { /* response data */ },
  "message": "Optional success message"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message"
}
```

## Authentication

Protected endpoints memerlukan authentication via Supabase auth cookies atau Bearer token.

```bash
# With Bearer token
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/protected/profile
```

## Endpoints

### Users

#### GET /api/users
Get all users.

**Query Parameters:**
- `limit` (optional): Number of users to return (default: all)

**Example Request:**
```bash
curl http://localhost:3000/api/users?limit=10
```

**Example Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "username": "johndoe",
      "created_at": "2024-12-01T00:00:00Z",
      "updated_at": "2024-12-01T00:00:00Z"
    }
  ]
}
```

---

#### POST /api/users
Create a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "johndoe"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","username":"johndoe"}'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "johndoe",
    "created_at": "2024-12-01T00:00:00Z",
    "updated_at": "2024-12-01T00:00:00Z"
  },
  "message": "User created successfully"
}
```

---

#### GET /api/users/[id]
Get a specific user by ID.

**URL Parameters:**
- `id`: User UUID

**Example Request:**
```bash
curl http://localhost:3000/api/users/123e4567-e89b-12d3-a456-426614174000
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "user@example.com",
    "username": "johndoe",
    "created_at": "2024-12-01T00:00:00Z",
    "updated_at": "2024-12-01T00:00:00Z"
  }
}
```

---

#### PATCH /api/users/[id]
Update a user.

**URL Parameters:**
- `id`: User UUID

**Request Body:**
```json
{
  "username": "newusername",
  "email": "newemail@example.com"
}
```

**Example Request:**
```bash
curl -X PATCH http://localhost:3000/api/users/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -d '{"username":"newusername"}'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "email": "user@example.com",
    "username": "newusername",
    "created_at": "2024-12-01T00:00:00Z",
    "updated_at": "2024-12-01T10:30:00Z"
  },
  "message": "User updated successfully"
}
```

---

#### DELETE /api/users/[id]
Delete a user.

**URL Parameters:**
- `id`: User UUID

**Example Request:**
```bash
curl -X DELETE http://localhost:3000/api/users/123e4567-e89b-12d3-a456-426614174000
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "success": true
  },
  "message": "User deleted successfully"
}
```

---

### Protected Endpoints

#### GET /api/protected/profile
Get current authenticated user's profile.

**Requires:** Authentication

**Example Request:**
```bash
curl http://localhost:3000/api/protected/profile \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "aud": "authenticated",
      "role": "authenticated"
    },
    "profile": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "johndoe",
      "created_at": "2024-12-01T00:00:00Z",
      "updated_at": "2024-12-01T00:00:00Z"
    }
  }
}
```

---

## Edge Functions

### Example Function

**Endpoint:** `https://your-project.supabase.co/functions/v1/example-function`

**Method:** POST

**Request Body:**
```json
{
  "name": "World"
}
```

**Example Request:**
```bash
curl -X POST https://your-project.supabase.co/functions/v1/example-function \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"World"}'
```

**Example Response:**
```json
{
  "message": "Hello World from Edge Function!",
  "user": "user@example.com",
  "data": [ /* users data */ ]
}
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error |

---

## Common Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Email and username are required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Rate Limiting

(To be implemented)

Current: No rate limiting
Recommended: 100 requests per minute per IP

---

## Postman Collection

Import this base collection to get started:

```json
{
  "info": {
    "name": "Next.js Supabase API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Users",
      "item": [
        {
          "name": "Get All Users",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/api/users"
          }
        },
        {
          "name": "Create User",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/api/users",
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"user@example.com\",\n  \"username\": \"johndoe\"\n}"
            }
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000"
    }
  ]
}
```

---

## Frontend Integration Examples

### Using fetch

```typescript
// GET request
const response = await fetch('/api/users');
const result = await response.json();

if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error);
}
```

### Using with React

```typescript
'use client';

import { useState, useEffect } from 'react';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          setUsers(result.data);
        }
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.username}</div>
      ))}
    </div>
  );
}
```

---

## Notes

- All timestamps are in ISO 8601 format
- All IDs are UUIDs
- Content-Type for requests should be `application/json`
- Responses are always in JSON format
