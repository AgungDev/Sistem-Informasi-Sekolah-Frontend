# 🔌 API Endpoints yang Diharapkan

Dokumentasi tentang endpoint API yang harus tersedia di backend.

## Base URL

```
https://api.myprogram.com
```

## Authentication Endpoints

### 1. Login

**Endpoint:** `POST /auth/login`

**Request:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user_123",
    "name": "John Doe",
    "email": "user@example.com",
    "role": "ADMIN_SEKOLAH",
    "tenant_id": "tenant_456",
    "permissions": ["view_arkas", "view_audit_log", "manage_users"]
  }
}
```

**Response (400/401):**

```json
{
  "message": "Invalid credentials"
}
```

---

### 2. Refresh Token

**Endpoint:** `POST /auth/refresh`

**Request:**

```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200 OK):**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (401):**

```json
{
  "message": "Refresh token invalid or expired"
}
```

---

## User Endpoints

### 3. Get Current User

**Endpoint:** `GET /users/me`

**Headers:**

```
Authorization: Bearer <access_token>
```

**Response (200 OK):**

```json
{
  "id": "user_123",
  "name": "John Doe",
  "email": "user@example.com",
  "role": "ADMIN_SEKOLAH",
  "tenant_id": "tenant_456",
  "permissions": ["view_arkas", "view_audit_log"]
}
```

---

## ARKAS Endpoints

### 4. Get Financial Reports

**Endpoint:** `GET /arkas/laporan`

**Headers:**

```
Authorization: Bearer <access_token>
```

**Response (200 OK):**

```json
[
  {
    "id": "report_1",
    "title": "Laporan Keuangan Bulanan",
    "date": "2024-01-31",
    "total_income": 50000000,
    "total_expense": 30000000,
    "balance": 20000000
  }
]
```

---

## Authorization Header

Semua protected endpoints membutuhkan:

```
Authorization: Bearer <access_token>
```

## Token Structure

Frontend mengharapkan JWT dengan claims:

```json
{
  "user_id": "user_123",
  "email": "user@example.com",
  "role": "ADMIN_SEKOLAH",
  "tenant_id": "tenant_456",
  "permissions": ["view_arkas", "view_audit_log"],
  "exp": 1672531200
}
```

## Error Handling

- **401 Unauthorized**: Token expired atau invalid → Trigger refresh
- **403 Forbidden**: User tidak memiliki permission
- **404 Not Found**: Resource tidak ditemukan
- **500 Internal Server Error**: Server error

## Notes

- Semua request & response menggunakan JSON
- Timestamp dalam ISO 8601 format
- Currencies dalam Rupiah (IDR)
- Frontend hanya komunikasi melalui API Gateway, bukan langsung ke Auth Service atau Arkas Service
