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

Struktur modular berbasis domain:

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

Pisahkan berdasarkan domain, bukan berdasarkan file type.

Lihat [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) untuk detail lengkap.

---

## 🎨 Role-Based UI Rendering

Frontend membaca role & permission dari token:

Contoh role:

- **SUPER_ADMIN** - Admin sistem global
- **ADMIN_SEKOLAH** - Admin sekolah
- **BENDAHARA** - Staf keuangan (treasurer)
- **AKUNTAN** - Akuntan

UI hanya menampilkan fitur sesuai permission.

Contoh:

- Bendahara tidak bisa melihat audit log global
- SUPER_ADMIN bisa manage semua tenant

**Penting:** Frontend hanya menyembunyikan UI.
Backend yang menentukan izin final.

---

## 🚀 Quick Start

### Prerequisites

- Node.js v16+
- npm atau yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env

# 3. Run development server
npm run dev
```

Aplikasi akan membuka di `http://localhost:3000`

Lihat [SETUP_GUIDE.md](SETUP_GUIDE.md) untuk detail lengkap.

---

## 📚 Tech Stack

- **React.js** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client dengan JWT interceptor
- **Zustand** - State management untuk auth
- **Vite** - Build tool & dev server

---

## 📖 Documentation

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Installation & running guide
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Folder structure explanation
- [API_ENDPOINTS.md](API_ENDPOINTS.md) - Expected API endpoints
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contributing guidelines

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

### Deploy ke Vercel

```bash
# Push ke GitHub
git push origin main

# Connect di Vercel dan deploy otomatis
```

Lihat [SETUP_GUIDE.md](SETUP_GUIDE.md#deployment) untuk opsi deployment lainnya.

---

## 📦 Available Scripts

```bash
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 🔑 Demo Credentials

Untuk testing:

```
Email: admin@sekolah.com
Password: password123
```

Credentials ini ditampilkan di halaman login.

---

## 🛠️ Key Features

✅ JWT Authentication dengan auto-refresh
✅ Multi-tenant support
✅ Role-based access control (RBAC)
✅ Protected routes
✅ State management dengan Zustand
✅ Modular architecture
✅ Form validation utilities
✅ Currency & date formatting

---

## 📁 Folder Structure

```
src/
├── app/              - App-level components
├── features/         - Feature modules (auth, dashboard, arkas)
├── components/       - Reusable UI components
├── services/         - API & business logic
├── hooks/            - Custom React hooks
├── utils/            - Utility functions (validation, formatting, etc)
├── App.jsx           - Main app component with routing
└── main.jsx          - React entry point
```

---

## 🚀 Next Steps

1. Setup development environment
2. Understand project structure (lihat PROJECT_STRUCTURE.md)
3. Review authentication flow (lihat SETUP_GUIDE.md)
4. Check API endpoints yang diharapkan (lihat API_ENDPOINTS.md)
5. Mulai develop features baru

---

## ⚠️ Prinsip Penting

Frontend bukan security layer. JWT validation dan authorization final selalu di backend.

Frontend bertugas untuk:

- UX/UI yang baik
- UI control berdasarkan role
- Token management
- Error handling

---

## 📞 Support

- Review dokumentasi terlebih dahulu
- Check existing issues
- Lihat contributing guide untuk kontribusi

---

## 📄 License

MIT License - Gunakan sesuai kebutuhan

---

## 👥 Contributors

Terima kasih atas kontribusi Anda! 🎉

Lihat [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan kontribusi.
