# Contributing Guide

Panduan untuk berkontribusi pada proyek Sistem Informasi Sekolah Frontend.

## Getting Started

1. Fork repository ini
2. Clone fork Anda: `git clone <your-fork-url>`
3. Create feature branch: `git checkout -b feature/your-feature`
4. Setup development environment (lihat [SETUP_GUIDE.md](SETUP_GUIDE.md))

## Code Style

### File Naming

- **Components**: PascalCase (e.g., `LoginPage.jsx`, `ProtectedRoute.jsx`)
- **Functions**: camelCase (e.g., `loginUser()`, `validateEmail()`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_ROUTES`, `USER_ROLES`)
- **Folders**: camelCase (e.g., `src/features/auth`)

### JavaScript Style

```javascript
// ✅ Good
const handleLogin = async (email, password) => {
  const result = await loginUser(email, password);
  if (result.success) {
    navigate("/dashboard");
  }
};

// ❌ Bad
const handle_login = async (email, password) => {
  result = loginUser(email, password);
  if (result.success) {
    navigate("/dashboard");
  }
};
```

### React Components

```javascript
// ✅ Good - Functional component with clear structure
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState("");

  const handleAction = () => {
    // logic
  };

  return <div>{/* JSX */}</div>;
};

export default MyComponent;

// ✅ Good - Include JSDoc comments for complex components
/**
 * LoginPage Component
 * Handles user authentication
 *
 * @returns {JSX.Element} Login form with validation
 */
const LoginPage = () => {
  // ...
};
```

### JSDoc Comments

```javascript
/**
 * Brief description of function
 *
 * @param {type} paramName - Parameter description
 * @returns {type} Return value description
 *
 * @example
 * formatCurrency(1000000)
 * // Returns: "Rp 1.000.000"
 */
export const formatCurrency = (amount) => {
  // implementation
};
```

## Commit Messages

Format: `<type>(<scope>): <subject>`

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Tests
- `chore`: Maintenance

### Examples

```
feat(auth): add password reset feature
fix(arkas): handle null values in currency formatting
docs(setup): update installation instructions
refactor(components): improve layout component structure
```

## Pull Request Process

1. **Before Submitting**
   - Run `npm run lint` to check code style
   - Test your changes thoroughly
   - Update documentation if needed
   - Make sure all commits are meaningful

2. **PR Description**
   Include:
   - What changes were made
   - Why these changes were necessary
   - Related issue numbers (if any)
   - Screenshots (if UI changes)
   - Testing steps

3. **Example PR Description**

   ```
   ## Description
   Added token refresh mechanism to handle expired JWT tokens.

   ## Related Issue
   Closes #123

   ## Changes Made
   - Implement JWT refresh interceptor in apiService.js
   - Add automatic token refresh on 401 response
   - Update auth flow documentation

   ## Testing
   - [ ] Manual testing with valid/invalid tokens
   - [ ] Test refresh token expiration
   - [ ] Verify redirect to login on failure

   ## Screenshots
   (if applicable)
   ```

4. **Code Review**
   - Address reviewer comments
   - Re-request review after making changes
   - Be open to suggestions

## Project Structure Guidelines

### Adding New Features

```
src/features/new-feature/
├── NewFeaturePage.jsx    # Main page component
├── components/
│   └── NewFeatureCard.jsx
├── hooks/
│   └── useNewFeature.js
└── services/
    └── newFeatureService.js
```

### Adding New Utilities

```
src/utils/
└── newUtility.js         # With JSDoc comments
```

### Adding New Components

```
src/components/
└── NewComponent.jsx      # Reusable component with JSDoc
```

## Testing

While the project doesn't have automated tests setup yet, test manually:

1. **Login/Logout Flow**
   - Test login with valid credentials
   - Test login with invalid credentials
   - Test logout functionality
   - Verify tokens are stored/cleared

2. **Role-Based Access**
   - Login with different roles
   - Verify UI renders correctly per role
   - Test protected routes

3. **API Communication**
   - Mock API responses
   - Test error handling
   - Test token refresh

4. **UI/UX**
   - Test responsive design
   - Test form validation
   - Test error messages

## Documentation

- Document new functions with JSDoc
- Update README.md if making significant changes
- Update PROJECT_STRUCTURE.md if adding new folders
- Update API_ENDPOINTS.md if consuming new endpoints

## Questions?

- Check existing documentation
- Look at similar implementations
- Ask in issues or discussions

## Code of Conduct

- Be respectful to all contributors
- Focus on the code, not the person
- Help others learn and grow
- Report harassment or discrimination

Thank you for contributing! 🎉
