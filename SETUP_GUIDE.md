# 🚀 Setup & Running Guide

Panduan untuk setup dan menjalankan aplikasi frontend.

## Prerequisites

- **Node.js** v16+ (download dari https://nodejs.org/)
- **npm** atau **yarn**
- Git

## Installation

### 1. Clone Repository

```bash
cd Sistem-Informasi-Sekolah-Frontend
```

### 2. Install Dependencies

```bash
npm install
```

atau dengan yarn:

```bash
yarn install
```

### 3. Setup Environment Variables

Copy `.env.example` ke `.env`:

```bash
cp .env.example .env
```

Edit `.env` sesuai kebutuhan:

```env
VITE_API_URL=https://api.myprogram.com
VITE_APP_URL=https://myprogram.com
```

## Running the Application

### Development Mode

```bash
npm run dev
```

Aplikasi akan membuka di `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output akan tersimpan di folder `dist/`

### Preview Production Build

```bash
npm run preview
```

## Project Structure

Lihat `PROJECT_STRUCTURE.md` untuk detail struktur folder.

## Key Features

✅ **Authentication** - Login dengan JWT
✅ **Token Management** - Auto-refresh token
✅ **Multi-Tenant** - Support multiple schools/tenants
✅ **Role-Based Access** - UI rendered berdasarkan role
✅ **Protected Routes** - Route protection untuk unauthorized users
✅ **State Management** - Zustand untuk auth state
✅ **API Integration** - Axios dengan interceptor

## File-File Penting

| File                                | Fungsi                                |
| ----------------------------------- | ------------------------------------- |
| `src/App.jsx`                       | Main app component & routing          |
| `src/services/apiService.js`        | Axios instance dengan JWT interceptor |
| `src/services/authService.js`       | Auth functions (login, logout, token) |
| `src/hooks/useAuth.js`              | Zustand auth store                    |
| `src/components/ProtectedRoute.jsx` | Route protection                      |
| `src/components/Layout.jsx`         | Main layout dengan navbar & sidebar   |

## Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Demo Credentials

Untuk testing login, gunakan:

```
Email: admin@sekolah.com
Password: password123
```

Credentials ini ditampilkan di halaman login sebagai bantuan.

## Troubleshooting

### Port 3000 sudah digunakan

Vite akan otomatis menggunakan port berikutnya (3001, 3002, dll)

### Module not found error

```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Error

- Pastikan `VITE_API_URL` di `.env` sudah benar
- Pastikan backend API sedang running
- Check CORS configuration di backend

### Token not working

- Clear localStorage dan login lagi
- Check apakah backend mengembalikan `access_token` dan `refresh_token`
- Lihat browser console untuk error detail

## Development Tips

1. **Hot Module Replacement (HMR)** - Vite mendukung HMR, perubahan kode langsung reload
2. **DevTools** - Gunakan React DevTools extension di browser
3. **Network Tab** - Check Network tab di DevTools untuk melihat API calls
4. **Console Logs** - Gunakan `console.log()` untuk debugging

## Building for Different Environments

### Staging

```bash
VITE_API_URL=https://staging-api.myprogram.com npm run build
```

### Production

```bash
VITE_API_URL=https://api.myprogram.com npm run build
```

## Deployment

### Vercel

1. Push ke GitHub
2. Connect repository di Vercel
3. Set environment variables di Vercel settings
4. Deploy automatically

### Netlify

1. Push ke GitHub
2. Connect repository di Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Set environment variables
6. Deploy

### Manual Deployment

1. Run `npm run build`
2. Upload folder `dist/` ke server/hosting
3. Configure web server untuk SPA routing (untuk React Router)

### SPA Routing Configuration

Untuk server yang support `.htaccess` (Apache):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} -f [OR]
  RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
  RewriteRule ^ /index.html [L]
</IfModule>
```

## Next Steps

1. Sesuaikan UI dengan design system/branding sekolah
2. Tambah more features sesuai requirement
3. Implement unit tests dengan Jest/Vitest
4. Setup CI/CD pipeline
5. Configure analytics & error tracking

## Support & Documentation

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
