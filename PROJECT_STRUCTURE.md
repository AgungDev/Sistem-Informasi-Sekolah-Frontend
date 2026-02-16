# 📁 Struktur Folder & File Project

## Overview

Aplikasi React berbasis modular untuk frontend Sistem Informasi Sekolah Multi-Tenant.

```
src/
├── app/                          # App-level components
│   └── UnauthorizedPage.jsx      # Halaman akses ditolak
│
├── features/                     # Feature modules (domain-based)
│   ├── auth/
│   │   └── LoginPage.jsx         # Halaman login
│   ├── dashboard/
│   │   └── DashboardPage.jsx     # Dashboard utama
│   └── arkas/
│       └── ArkasPage.jsx         # Halaman ARKAS (keuangan)
│
├── components/                   # Reusable UI components
│   ├── Layout.jsx                # Layout dengan navbar & sidebar
│   └── ProtectedRoute.jsx        # Route protection component
│
├── services/                     # API & business logic services
│   ├── apiService.js             # Axios instance dengan interceptor
│   └── authService.js            # Authentication functions
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.js                # Auth store hook (Zustand)
│   └── useRoles.js               # Role-based hooks
│
├── context/                      # React context (if needed)
│
├── utils/                        # Utility functions
│
├── routes/                       # Route configuration (if needed)
│
├── App.jsx                       # Main App component
├── main.jsx                      # React entry point
└── index.css                     # Global styles

public/                           # Static assets

vite.config.js                    # Vite configuration
package.json                      # Dependencies & scripts
.env                              # Environment variables
.env.example                      # Example env file
.gitignore                        # Git ignore rules
.eslintrc.json                    # ESLint configuration
```

## Deskripsi Setiap Folder

### 📱 `/src/app`

- Komponen level aplikasi
- Page-level components yang tidak spesifik ke feature

### 🎯 `/src/features`

Struktur berbasis **domain/feature** bukan tipe file:

- **auth**: Feature autentikasi
- **dashboard**: Dashboard utama
- **arkas**: Feature ARKAS (keuangan)

Setiap feature fokus pada satu tanggung jawab.

### 🎨 `/src/components`

Reusable UI components:

- `Layout.jsx`: Layout wrapper dengan navbar & sidebar
- `ProtectedRoute.jsx`: Higher-order component untuk route protection

### 🔌 `/src/services`

Services untuk komunikasi backend & business logic:

- `apiService.js`: Axios instance dengan JWT interceptor
- `authService.js`: Fungsi autentikasi (login, logout, token management)

### 🪝 `/src/hooks`

Custom React hooks untuk state management & logic:

- `useAuth.js`: Zustand store untuk auth state
- `useRoles.js`: Hooks untuk role/permission checking

### 🛣️ `/src/routes` (optional)

Bisa digunakan jika routing menjadi kompleks.

### 🔧 `/src/utils`

Utility functions untuk date formatting, validation, dll.

## Prinsip Struktur

✅ **Domain-based structure** - Kelompokkan berdasarkan feature/domain, bukan tipe file
✅ **Modular** - Setiap feature independen dan reusable
✅ **Separation of concerns** - Services terpisah dari components
✅ **Scalable** - Mudah menambah feature baru
