
import {
Activity,
Users,
Trophy,
Swords,
TrendingUp,
Bell,
} from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

import "../styles/Dashboard.css";

function Dashboard() {
// Recuperamos la sesión del usuario autenticado.
const { session } = useAuth();

return (
<div className="dashboard-layout">

    {/* Contenido principal del Dashboard. */}
    <main className="dashboard-main">

    {/* Cabecera superior. */}
    <header className="dashboard-header">
        <div>
        <span className="dashboard-breadcrumb">
            TEAM MANAGEMENT / OVERVIEW
        </span>
        <h1>Overview</h1>
        <p>Track your team's competitive performance.</p>
        </div>

        {/* Acciones y usuario. */}
        <div className="header-actions">
        <button
            className="notification-button"
            aria-label="Notifications"
        >
            <Bell size={19} />
            <span className="notification-dot" />
        </button>

        <div className="user-profile">
            <div className="user-avatar">
            {session?.user.email?.charAt(0).toUpperCase() ?? "U"}
            </div>

            <div className="user-information">
            <strong>Team Manager</strong>
            <span>{session?.user.email}</span>
            </div>
        </div>
        </div>
    </header>

    {/* Zona de contenido. */}
    <div className="dashboard-content">

        {/* Título de bienvenida. */}
        <section className="welcome-section">
        <div>
            <span className="welcome-eyebrow">
            YOUR TEAM AT A GLANCE
            </span>
            <h2>Welcome back.</h2>
            <p>Here's what's happening with your team.</p>
        </div>

        <div className="welcome-date">
            <Activity size={16} />
            <span>COMPETITIVE SEASON 2026</span>
        </div>
        </section>

        {/* Tarjetas con estadísticas generales. */}
        <section className="stats-grid">

        {/* Número de jugadores del equipo. */}
        <article className="stat-card">
            <div className="stat-card-top">
            <span>ROSTER SIZE</span>
            <Users size={19} />
            </div>
            <strong className="stat-value">0</strong>
            <span className="stat-description">
            Registered players
            </span>
        </article>

        {/* Número de partidas registradas. */}
        <article className="stat-card">
            <div className="stat-card-top">
            <span>MATCHES PLAYED</span>
            <Swords size={19} />
            </div>
            <strong className="stat-value">0</strong>
            <span className="stat-description">
            Total recorded matches
            </span>
        </article>

        {/* Porcentaje de victorias. */}
        <article className="stat-card">
            <div className="stat-card-top">
            <span>WIN RATE</span>
            <TrendingUp size={19} />
            </div>
            <strong className="stat-value">—%</strong>
            <span className="stat-description">
            Overall win rate
            </span>
        </article>

        {/* Número de competiciones. */}
        <article className="stat-card">
            <div className="stat-card-top">
            <span>COMPETITIONS</span>
            <Trophy size={19} />
            </div>
            <strong className="stat-value">0</strong>
            <span className="stat-description">
            Active competitions
            </span>
        </article>

        </section>

        {/* Paneles inferiores del Dashboard. */}
        <section className="dashboard-panels">

        {/* Panel de actividad reciente. */}
        <article className="dashboard-panel activity-panel">
            <div className="panel-heading">
            <div>
                <h3>Recent activity</h3>
                <p>Your team's latest updates.</p>
            </div>
            <Activity size={19} />
            </div>

            <div className="empty-state">
            <Activity size={30} />
            <strong>No activity yet</strong>
            <span>
                Your team's activity will appear here.
            </span>
            </div>
        </article>

        {/* Panel de próximos eventos. */}
        <article className="dashboard-panel events-panel">
            <div className="panel-heading">
            <div>
                <h3>Upcoming events</h3>
                <p>What's next for your team.</p>
            </div>
            <Trophy size={19} />
            </div>

            <div className="empty-state">
            <Trophy size={30} />
            <strong>No upcoming events</strong>
            <span>
                Your scheduled competitions will appear here.
            </span>
            </div>
        </article>

        </section>

        {/* Aviso de que el Dashboard todavía está en desarrollo. */}
        <footer className="dashboard-footer">
        LOL TEAM MANAGER · TEAM PERFORMANCE CENTER
        </footer>

    </div>
    </main>
</div>
);
}

export default Dashboard;
