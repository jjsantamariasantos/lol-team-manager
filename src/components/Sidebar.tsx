
import {
LayoutDashboard,
Users,
Trophy,
Swords,
ClipboardList,
CalendarDays,
Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

import "../styles/Sidebar.css";

// Definimos las propiedades que recibirá el Sidebar.
interface SidebarProps {
onLogout: () => void;
}

// Propiedades de cada elemento reutilizable del menú.
interface NavItemProps {
icon: ReactNode;
label: string;
to: string;
}

// Componente reutilizable para crear enlaces de navegación.
function NavItem({ icon, label, to }: NavItemProps) {
return (
// NavLink permite navegar y detectar automáticamente la ruta activa.
<NavLink
    to={to}
    end
    className={({ isActive }) =>
    `sidebar-link ${isActive ? "active" : ""}`
    }
>
    {icon}
    <span>{label}</span>
</NavLink>
);
}

function Sidebar({ onLogout }: SidebarProps) {
return (
<aside className="sidebar">

    {/* Identidad de la aplicación. */}
    <div className="sidebar-brand">
    <div className="sidebar-brand-icon">
        <Swords size={22} />
    </div>

    <div className="sidebar-brand-text">
        <span>LOL TEAM</span>
        <strong>MANAGER</strong>
    </div>
    </div>

    {/* Información del equipo seleccionado. */}
    <div className="team-selector">
    <span className="team-selector-label">CURRENT TEAM</span>

    <div className="team-selector-content">
        <div className="team-avatar">T</div>

        <div>
        <strong>My Team</strong>
        <span>Competitive roster</span>
        </div>
    </div>
    </div>

    {/* Menú principal de navegación. */}
    <nav className="sidebar-navigation">
    <span className="sidebar-section-label">MAIN MENU</span>

    {/* Cada opción apunta a su correspondiente ruta. */}
    <NavItem
        icon={<LayoutDashboard size={18} />}
        label="Overview"
        to="/dashboard"
    />

    <NavItem
        icon={<Users size={18} />}
        label="Roster"
        to="/roster"
    />

    <NavItem
        icon={<Trophy size={18} />}
        label="Champions"
        to="/champions"
    />

    <NavItem
        icon={<Swords size={18} />}
        label="Matches"
        to="/matches"
    />

    <NavItem
        icon={<ClipboardList size={18} />}
        label="Drafts"
        to="/drafts"
    />

    <NavItem
        icon={<CalendarDays size={18} />}
        label="Competitions"
        to="/competitions"
    />

    {/* Separación entre navegación y configuración. */}
    <div className="sidebar-divider" />

    <span className="sidebar-section-label">PREFERENCES</span>

    <NavItem
        icon={<Settings size={18} />}
        label="Settings"
        to="/settings"
    />
    </nav>

    {/* Zona inferior del menú. */}
    <div className="sidebar-bottom">

    {/* Indicador visual del estado de la aplicación. */}
    <div className="sidebar-status">
        <span className="status-indicator" />
        <span>System operational</span>
    </div>

    {/* Ejecuta la función de cierre de sesión recibida por props. */}
    <button className="sidebar-logout" onClick={onLogout}>
        Log out
    </button>

    <span className="sidebar-version">
        LOL TEAM MANAGER · v1.0
    </span>
    </div>
</aside>
);
}

export default Sidebar;
