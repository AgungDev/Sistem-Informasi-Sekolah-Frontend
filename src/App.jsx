import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import useAuthStore from "./hooks/useAuth";
import { ProtectedRoute } from "./components/ProtectedRoute";
import LandingPage from "./features/landing/LandingPage";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import ArkasPage from "./features/arkas/ArkasPage";
import UnauthorizedPage from "./app/UnauthorizedPage";

// Create router dengan future flags untuk suppress warnings
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <LandingPage />,
    },
    {
      path: "/login",
      element: <LoginPage />,
    },
    {
      path: "/unauthorized",
      element: <UnauthorizedPage />,
    },
    {
      path: "/dashboard",
      element: <ProtectedRoute element={<DashboardPage />} />,
    },
    {
      path: "/arkas",
      element: (
        <ProtectedRoute
          element={<ArkasPage />}
          requiredPermission="view_arkas"
        />
      ),
    },
    {
      path: "*",
      element: (
        <div style={{ textAlign: "center", marginTop: "5rem" }}>
          <h2>404 - Halaman tidak ditemukan</h2>
          <a href="/">Kembali ke Home</a>
        </div>
      ),
    },
  ],
  {
    // React Router v7 - no future flags needed
  },
);

function App() {
  const { restoreUser } = useAuthStore();

  // Restore user from storage on app load - only once when component mounts
  useEffect(() => {
    restoreUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <RouterProvider router={router} />;
}

export default App;
