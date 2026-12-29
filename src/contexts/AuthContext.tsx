
// Importamos las herramientas de React necesarias para crear
// un contexto, guardar información y ejecutar efectos.
import {
createContext,
useContext,
useEffect,
useState,
type ReactNode,
} from "react";

// Importamos el tipo Session de Supabase.
// Representa la sesión activa de un usuario autenticado.
import type { Session } from "@supabase/supabase-js";

// Importamos nuestro cliente de Supabase.
import { supabase } from "../lib/supabase";

// Definimos qué información estará disponible
// para los componentes que utilicen nuestro contexto.
interface AuthContextType {
// Sesión del usuario o null si no está autenticado.
session: Session | null;

// Indica si todavía estamos comprobando la sesión.
loading: boolean;
}

// Creamos el contexto de autenticación.
// Inicialmente no tiene ningún valor.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider será el componente que proporcione
// la información de autenticación a toda la aplicación.
export function AuthProvider({ children }: { children: ReactNode }) {

// Guardamos la sesión actual del usuario.
const [session, setSession] = useState<Session | null>(null);

// Mientras comprobamos la sesión, loading será true.
const [loading, setLoading] = useState(true);

// useEffect ejecuta este código cuando se monta el componente.
useEffect(() => {

// Comprobamos si existe una sesión guardada en Supabase.
supabase.auth.getSession().then(({ data }) => {

    // Guardamos la sesión recuperada.
    setSession(data.session);

    // Indicamos que la comprobación inicial ha terminado.
    setLoading(false);
});

// Nos suscribimos a los cambios de autenticación.
// Por ejemplo: iniciar sesión, cerrar sesión o renovar sesión.
const {
    data: { subscription },
} = supabase.auth.onAuthStateChange((_event, session) => {

    // Actualizamos la sesión cuando Supabase notifica un cambio.
    setSession(session);

    // Indicamos que ya hemos recibido el estado de autenticación.
    setLoading(false);
});

// Limpiamos la suscripción cuando el componente se desmonta.
// Esto evita mantener escuchas innecesarias.
return () => subscription.unsubscribe();

}, []);

// Proporcionamos session y loading a todos los componentes
// que estén dentro de AuthProvider.
return (
<AuthContext.Provider value={{ session, loading }}>
    {children}
</AuthContext.Provider>
);
}

// Hook personalizado para consultar la autenticación
// desde cualquier componente de React.
export function useAuth() {

// Recuperamos el valor del contexto.
const context = useContext(AuthContext);

// Si el componente no está dentro de AuthProvider,
// mostramos un error para detectar una mala configuración.
if (!context) {
throw new Error("useAuth must be used within AuthProvider");
}

// Devolvemos la sesión y el estado de carga.
return context;
}
