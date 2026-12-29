
// useState permite guardar y actualizar información dentro del componente.
// FormEvent proporciona el tipo del evento de envío del formulario.
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
// Importamos los iconos que utilizamos en el diseño del Login.
import {
  Swords,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

// Importamos nuestro cliente de Supabase para realizar la autenticación.
import { supabase } from "../lib/supabase";

// Importamos los estilos específicos de esta página.
import "../styles/Login.css";

function Login() {
    // Permite navegar a otras páginas después del inicio de sesión.
    const navigate = useNavigate();
    // Guarda el email que introduce el usuario.
    const [email, setEmail] = useState("");

  // Guarda la contraseña introducida.
    const [password, setPassword] = useState("");

  // Controla si la contraseña se muestra como texto o permanece oculta.
    const [showPassword, setShowPassword] = useState(false);

  // Indica si estamos esperando la respuesta de Supabase.
    const [loading, setLoading] = useState(false);

  // Guarda el mensaje de error que queremos mostrar al usuario.
    const [error, setError] = useState("");

  // Función que se ejecuta cuando el usuario envía el formulario.
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Evitamos que el navegador recargue la página al enviar el formulario.
    e.preventDefault();

    // Activamos el indicador de carga y limpiamos errores anteriores.
    setLoading(true);
    setError("");

    // Enviamos el email y la contraseña a Supabase para autenticarlos.
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    // Si Supabase devuelve un error, mostramos un mensaje.
    if (error) {
        setError("Invalid email or password.");

        // Terminamos el estado de carga.
    setLoading(false);

    // Redirigimos al usuario al Dashboard tras autenticarse.
    navigate("/dashboard", { replace: true });
    return;
    }

    // Si el inicio de sesión funciona, dejamos de mostrar la carga.
    // La redirección al Dashboard se implementará posteriormente.
    setLoading(false);
    // Redirigimos al Dashboard después del inicio de sesión.
    navigate("/dashboard", { replace: true });
    }

    return (
    // Contenedor principal de toda la pantalla de inicio de sesión.
    <main className="login-page">

      {/* Elemento decorativo del fondo */}
        <div className="background-glow" />

      {/* Barra superior con la identidad de la aplicación */}
        <header className="topbar">
        <div className="brand">

          {/* Icono de la aplicación */}
            <div className="brand-icon">
            <Swords size={23} />
            </div>

          {/* Nombre de la aplicación */}
            <span>LOL TEAM <strong>MANAGER</strong></span>
        </div>

        {/* Indicador visual del portal del equipo */}
        <div className="portal-label">
            <span className="status-dot" />
            TEAM PORTAL
        </div>
        </header>

      {/* Zona central donde aparece la tarjeta de Login */}
        <section className="login-container">
        <div className="login-card">

          {/* Título y descripción del formulario */}
            <div className="heading">
            <span className="eyebrow">TEAM ACCESS</span>
            <h1>Welcome back.</h1>
            <p>Access your team's statistics and manage your roster.</p>
            </div>

          {/* Formulario de autenticación */}
            <form onSubmit={handleSubmit}>

            {/* Campo de email */}
            <label htmlFor="email">Email</label>
            <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
            />

            {/* Campo de contraseña y botón para mostrarla */}
            <label htmlFor="password">Password</label>
            <div className="password-field">
                <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                />

              {/* Alterna entre mostrar y ocultar la contraseña */}
                <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Show or hide password"
                >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
            </div>

            {/* Opciones adicionales del formulario */}
            <div className="form-options">

                {/* Casilla para recordar al usuario.
                  Todavía no tiene funcionalidad implementada. */}
                <label className="remember">
                <input type="checkbox" />
                <span>Remember me</span>
                </label>

              {/* Enlace provisional para recuperar la contraseña */}
                <a href="#forgot">Forgot your password?</a>
            </div>

            {/* Mostramos el error únicamente cuando existe */}
            {error && (
                <p className="login-error" role="alert">
                {error}
                </p>
            )}

            {/* Botón de envío del formulario */}
            <button
                className="login-button"
                type="submit"
                disabled={loading}
            >
              {/* Cambiamos el texto mientras Supabase procesa el login */}
                {loading ? "SIGNING IN..." : "LOG IN"}

              {/* Ocultamos la flecha durante la carga */}
                {!loading && <ArrowRight size={18} />}
            </button>
            </form>

          {/* Enlace provisional para solicitar acceso */}
            <div className="register">
            <span>Don't have an account?</span>
            <a href="#access">Request access</a>
            </div>
        </div>

        {/* Pie de página */}
        <footer className="login-footer">
            <span>BUILT FOR COMPETITION</span>
            <span>LOL STATS MANAGER © 2026</span>
        </footer>
        </section>
    </main>
    );
}

// Exportamos Login para poder utilizarlo desde App.tsx.
export default Login;
