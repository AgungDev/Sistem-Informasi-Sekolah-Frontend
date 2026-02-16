# 📦 Frontend – Multi-Tenant School System

Frontend adalah aplikasi web berbasis **React.js** yang berfungsi sebagai antarmuka utama pengguna dalam Sistem Informasi Sekolah berbasis multi-tenant.

Aplikasi ini berkomunikasi secara eksklusif dengan:

```
https://api.myprogram.com
```

Frontend **tidak pernah** berkomunikasi langsung dengan Auth Service atau Arkas Service.
Semua request harus melewati API Gateway.

---

## 🎯 Tujuan Frontend

Frontend bertanggung jawab untuk:

- Autentikasi user (login, logout, refresh session)
- Menyimpan access token secara aman (in-memory / secure storage)
- Mengirim Authorization header ke API
- Menampilkan UI sesuai role & permission
- Mengelola state aplikasi per tenant (sekolah)
- Menyediakan dashboard dan fitur ARKAS

Frontend bukan tempat business logic berat.
Semua logic validasi utama tetap di backend.

---

## 🧠 Konsep Multi-Tenant

Setiap user terikat pada satu tenant (sekolah).

Saat login berhasil, backend mengembalikan JWT berisi:

- user_id
- role
- tenant_id
- permissions

Frontend menggunakan data ini untuk:

- Mengatur tampilan menu
- Mengontrol akses halaman
- Menghindari render fitur yang tidak diizinkan

Namun:

> Validasi final tetap dilakukan di backend.

Frontend hanya sebagai guard UI, bukan security boundary utama.

---

## 🔐 Authentication Flow

1. User login
2. Backend mengirim:
   - access_token (short-lived)
   - refresh_token (long-lived)

3. Frontend:
   - Simpan access token (in-memory / secure)
   - Gunakan refresh token untuk renew session

4. Semua request API menyertakan:

```
Authorization: Bearer <access_token>
```

Jika token expired:

- Frontend otomatis request refresh
- Jika gagal → redirect ke login

---

## 🧱 Arsitektur Frontend (React)

Disarankan struktur modular:

```
src/
  app/
  features/
    auth/
    arkas/
    dashboard/
  components/
  services/
  hooks/
  utils/
  routes/
```

Pisahkan berdasarkan domain, bukan berdasarkan file type doang.

---

## 🎨 Role-Based UI Rendering

Frontend membaca role & permission dari token:

Contoh:

- SUPER_ADMIN
- ADMIN_SEKOLAH
- BENDAHARA
- AKUNTAN

UI hanya menampilkan fitur sesuai permission.

Contoh:

- Bendahara tidak bisa melihat audit log global
- SUPER_ADMIN bisa suspend tenant

Tapi ingat:
Frontend hanya menyembunyikan tombol.
Backend yang menentukan izin final.

---

## 🌐 Deployment

Domain publik:

```
https://myprogram.com
```

API Gateway:

```
https://api.myprogram.com
```

Frontend hanya komunikasi ke domain API Gateway.

---

## 🚀 Tech Stack

- React.js
- React Router
- Axios / Fetch
- State management (Zustand / Redux / Context)
- Vite / CRA

---

## ⚠️ Prinsip Penting

Frontend bukan security layer.
JWT validation dan authorization final selalu di backend.

Frontend bertugas untuk:

- UX
- UI control
- Token handling
- Error handling
