
import { Outlet, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Sidebar from "../components/Sidebar";
import "../styles/MainLayout.css";

function MainLayout() {
const navigate = useNavigate();

// Cierra la sesión del usuario y lo redirige a la página de inicio de sesión.
async function handleLogout() {
const { error } = await supabase.auth.signOut();

if (error) {
    console.error("Error signing out:", error.message);
    return;
}

navigate("/login");
}

return (
<div className="main-layout">
    {/* Barra lateral compartida por todas las páginas privadas. */}
    <Sidebar onLogout={handleLogout} />

    {/* Contenedor donde React Router renderiza la página seleccionada. */}
    <main className="main-content">
    <Outlet />
    </main>
</div>
);
}

export default MainLayout;
