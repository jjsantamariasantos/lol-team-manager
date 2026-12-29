
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Champions from "./pages/Champions";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* La página de inicio de sesión no utiliza la barra lateral. */}
          <Route path="/login" element={<Login />} />

          {/* Agrupa todas las páginas privadas bajo el mismo diseño. */}
          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            {/* Páginas accesibles únicamente después de iniciar sesión. */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/champions" element={<Champions />} />
          </Route>

          {/* Redirige la ruta principal al panel de control. */}
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          {/* Redirige las rutas inexistentes al inicio. */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
