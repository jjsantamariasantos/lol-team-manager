
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// Definimos las propiedades que recibirá el componente.
// children representa la página que queremos proteger.
interface ProtectedRouteProps {
  children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  // Recuperamos la sesión y el estado de carga del contexto.
  const { session, loading } = useAuth();

  // Mientras comprobamos la sesión, no decidimos todavía
  // si el usuario puede acceder o debe ser redirigido.
  if (loading) {
    return <p>Loading...</p>;
  }

  // Si no existe una sesión, enviamos al usuario al Login.
  // replace evita que pueda volver a la página protegida
  // mediante el botón Atrás del navegador.
  if (!session) {
    return <Navigate to="/login" replace />;
  }

  // Si existe una sesión, mostramos la página solicitada.
  return <>{children}</>;
}

// Exportamos el componente para utilizarlo en App.tsx.
export default ProtectedRoute;
