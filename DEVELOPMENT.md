# 💻 Development Tips & Best Practices

Panduan praktis untuk development aplikasi frontend.

## Development Workflow

### 1. Starting Development

```bash
npm run dev
```

- Opens browser automatically (jika strictPort=false di vite.config)
- Hot Module Replacement (HMR) enabled
- Check terminal untuk Vite server info

### 2. Useful Browser Tools

- **React DevTools** - Download extension di Chrome/Firefox
  - Inspect component tree
  - Check props & state
  - Track re-renders
- **Axios DevTools** - Monitor API requests
  - See request/response headers
  - Check request body
  - Useful untuk debugging API issues

### 3. Console Debugging

```javascript
// Log dengan context
console.log("AuthStore state:", authStore.getState());

// Log dalam object structure
const user = { name: "John", email: "john@example.com" };
console.table(user);

// Conditional logging
if (process.env.NODE_ENV === "development") {
  console.log("Debug info:", data);
}
```

---

## Common Development Tasks

### Adding New Page/Route

1. Create component in `src/features/[feature-name]/`
2. Import in `src/App.jsx`
3. Add route with `<Route>` component
4. Add navigation in Layout/Menu

Example:

```javascript
// src/features/reports/ReportsPage.jsx
const ReportsPage = () => {
  return (
    <Layout>
      <h2>Reports</h2>
      {/* content */}
    </Layout>
  );
};

// src/App.jsx - add this route
<Route
  path="/reports"
  element={<ProtectedRoute element={<ReportsPage />} />}
/>;
```

### Adding New API Call

1. Add endpoint function in `src/services/[service].js`
2. Use `apiClient` from `apiService.js`
3. Handle errors properly
4. Return structured response

Example:

```javascript
// src/services/reportService.js
export const getReports = async () => {
  try {
    const response = await apiClient.get("/reports");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || "Failed to fetch reports",
    };
  }
};
```

### Adding New Hook

1. Create file in `src/hooks/[hookName].js`
2. Export function starting with `use`
3. Include JSDoc comments

Example:

```javascript
// src/hooks/useReports.js
/**
 * Hook for managing report data
 * @returns {object} Reports state and functions
 */
export const useReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReports = async () => {
    // implementation
  };

  return { reports, loading, error, fetchReports };
};
```

### Adding New Utility Function

1. Create or edit file in `src/utils/`
2. Add JSDoc comments with usage examples
3. Export function as default and named
4. Add tests comment

Example:

```javascript
// src/utils/myUtil.js
/**
 * Validates if email is correct format
 * @param {string} email - Email to validate
 * @returns {boolean}
 *
 * @example
 * validateEmail('user@example.com') // true
 * validateEmail('invalid-email') // false
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export default {
  validateEmail,
};
```

---

## Handling Common Issues

### Issue: Token not being sent in requests

**Solution:**

```javascript
// Check in DevTools Network tab if Authorization header exists
// If not, verify token is in localStorage
localStorage.getItem("access_token");

// Check apiService.js interceptor is correct
// Add debug log in request interceptor
```

### Issue: API returns 401 (Unauthorized)

**Causes:**

- Token expired
- Token invalid
- Token not sent in header

**Solutions:**

```javascript
// Check network tab untuk request headers
// Verify VITE_API_URL di .env file
// Check backend returns valid JWT format
```

### Issue: Component not updating after state change

**Solutions:**

```javascript
// React Hook Rules:
// ❌ Don't call hooks conditionally
if (condition) {
  const [state, setState] = useState(); // WRONG
}

// ✅ Do this
const state = condition ? value1 : value2;

// ❌ Don't mutate state directly
user.name = "New Name"; // WRONG

// ✅ Do this
setUser({ ...user, name: "New Name" });
```

### Issue: Component renders multiple times

**Solutions:**

```javascript
// Check useEffect dependencies
useEffect(() => {
  fetchData();
  // Add missing dependencies!
}, []); // Empty array = run once

// Use React.memo for expensive components
export default React.memo(MyComponent);

// Check for infinite loops
useEffect(() => {
  setState(newValue); // BAD - will loop if newValue is in dependency
}, [newValue]);
```

---

## Performance Tips

### 1. Code Splitting (if needed later)

```javascript
import { lazy, Suspense } from 'react'

const DashboardPage = lazy(() => import('./DashboardPage'))

// In route
<Suspense fallback={<div>Loading...</div>}>
  <DashboardPage />
</Suspense>
```

### 2. Memoization

```javascript
// For expensive computations
const memoizedValue = useMemo(() => {
  return expensiveComputation(valueA, valueB);
}, [valueA, valueB]);

// For functions passed as props
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

### 3. Image Optimization

```javascript
// Resize images before upload
// Use WebP format if possible
// Lazy load images below fold
```

---

## Testing During Development

### Manual Testing Checklist

- [ ] Login/Logout flow works
- [ ] Tokens stored in localStorage
- [ ] API requests include Authorization header
- [ ] Token refresh works on 401
- [ ] Protected routes redirect to login if not authenticated
- [ ] UI updates based on user role/permission
- [ ] Forms validate properly
- [ ] Error messages display correctly
- [ ] Responsive design works on mobile
- [ ] No console errors/warnings

### Testing with Different Roles

```bash
# Login dengan different users di browser incognito
# Verify each user sees appropriate UI
# Test permission-based features

# Dev tips:
# 1. Keep 2 browser windows open (different roles)
# 2. Use localStorage to store test data
# 3. Mock API responses locally jika backend belum ready
```

---

## Git Commands for Development

```bash
# Create feature branch
git checkout -b feature/my-feature

# Commit changes
git add .
git commit -m "feat(auth): add password reset"

# Push to remote
git push origin feature/my-feature

# Create pull request (di GitHub)

# Keep branch updated
git fetch origin
git rebase origin/main
```

---

## Environment Variables Tips

### During Development

```env
# .env (local, not committed)
VITE_API_URL=http://localhost:8000
VITE_APP_URL=http://localhost:3000
VITE_DEBUG=true
```

### For Staging

```env
VITE_API_URL=https://staging-api.myprogram.com
VITE_APP_URL=https://staging.myprogram.com
VITE_DEBUG=false
```

### For Production

```env
VITE_API_URL=https://api.myprogram.com
VITE_APP_URL=https://myprogram.com
VITE_DEBUG=false
```

Access di component:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const debug = import.meta.env.VITE_DEBUG;
```

---

## Debugging Zustand State

```javascript
// In browser console
import useAuthStore from "./hooks/useAuth";
const state = useAuthStore.getState();
console.log(state); // See all auth state

// Listen to state changes
const unsubscribe = useAuthStore.subscribe((state) =>
  console.log("State updated:", state),
);
```

---

## VS Code Extensions (Recommended)

- **ES7+ React/Redux/React-Native Snippets** (dsznajder.es7-react-js-snippets)
- **Prettier** (esbenp.prettier-vscode) - Auto format code
- **ESLint** (dbaeumer.vscode-eslint) - Lint errors
- **Thunder Client** - Test APIs (alternative to Postman)
- **Rest Client** - Make HTTP requests directly in VS Code

---

## Useful VS Code Snippets

Create in `.vscode/settings.json`:

```json
{
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "editor.formatOnSave": true
}
```

---

## Production Build & Deployment

```bash
# Build
npm run build

# Check build output
npm run preview

# Build size analysis
npm run build -- --debug  # Shows build details
```

Check `dist/` folder untuk build output.

---

## Useful Links

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [MDN Web Docs](https://developer.mozilla.org)

---

## Need Help?

1. Check existing documentation
2. Search for similar issues in GitHub
3. Review similar implementation in codebase
4. Ask in issues or discussions

Happy coding! 🚀
