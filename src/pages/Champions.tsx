
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
Search,
Swords,
ArrowLeft,
X,
Heart,
Shield,
Zap,
Target,
Activity,
LoaderCircle,
} from "lucide-react";

import { supabase } from "../lib/supabase";
import "../styles/Champions.css";

// Estructura de los datos que recibimos de Supabase.
interface Champion {
id: string;
name: string;
title: string | null;
image_url: string | null;
tags: string[] | null;
version: string | null;
}

// Estructura de las estadísticas de un campeón.
interface ChampionStats {
hp: number;
hpperlevel: number;
mp: number;
mpperlevel: number;
movespeed: number;
armor: number;
armorperlevel: number;
spellblock: number;
spellblockperlevel: number;
attackrange: number;
hpregen: number;
hpregenperlevel: number;
mpregen: number;
mpregenperlevel: number;
attackdamage: number;
attackdamageperlevel: number;
attackspeed: number;
attackspeedperlevel: number;
}

// Estructura de las habilidades.
interface ChampionAbility {
id: string;
name: string;
description: string;
image: {
full: string;
};
cooldown?: number[];
cost?: number[];
range?: number[];
}

// Estructura de los datos detallados de Data Dragon.
interface ChampionDetails {
id: string;
name: string;
title: string;
lore: string;
tags: string[];
image: {
full: string;
};
stats: ChampionStats;
spells: ChampionAbility[];
passive: {
name: string;
description: string;
image: {
    full: string;
};
};
}

interface ChampionDetailResponse {
data: Record<string, ChampionDetails>;
}

// Clases disponibles para filtrar los campeones.
const CHAMPION_CLASSES = [
"All",
"Fighter",
"Tank",
"Mage",
"Assassin",
"Marksman",
"Support",
];

// Traducciones de las estadísticas para mostrarlas en la interfaz.
const STAT_LABELS = [
{ key: "hp", growth: "hpperlevel", label: "Health", icon: Heart },
{ key: "hpregen", growth: "hpregenperlevel", label: "Health Regen", icon: Activity },
{ key: "mp", growth: "mpperlevel", label: "Mana", icon: Zap },
{ key: "mpregen", growth: "mpregenperlevel", label: "Mana Regen", icon: Activity },
{ key: "attackdamage", growth: "attackdamageperlevel", label: "Attack Damage", icon: Swords },
{ key: "attackspeed", growth: "attackspeedperlevel", label: "Attack Speed", icon: Zap },
{ key: "armor", growth: "armorperlevel", label: "Armor", icon: Shield },
{ key: "spellblock", growth: "spellblockperlevel", label: "Magic Resistance", icon: Shield },
{ key: "movespeed", label: "Movement Speed", icon: Activity },
{ key: "attackrange", label: "Attack Range", icon: Target },
] as const;

function Champions() {
// Permite navegar entre las diferentes páginas de la aplicación.
const navigate = useNavigate();

// Lista completa de campeones obtenida de Supabase.
const [champions, setChampions] = useState<Champion[]>([]);

// Texto introducido en el buscador.
const [search, setSearch] = useState("");

// Clase seleccionada actualmente en los filtros.
const [selectedClass, setSelectedClass] = useState("All");

// Controla si todavía estamos esperando la respuesta de Supabase.
const [loading, setLoading] = useState(true);

// Almacena el mensaje que mostraremos si ocurre algún error.
const [error, setError] = useState("");

// Campeón seleccionado para mostrar su ficha.
const [selectedChampion, setSelectedChampion] = useState<Champion | null>(null);

// Información detallada del campeón seleccionado.
const [championDetails, setChampionDetails] = useState<ChampionDetails | null>(null);

// Controla la carga de los detalles del campeón.
const [detailsLoading, setDetailsLoading] = useState(false);

// Almacena errores al consultar Data Dragon.
const [detailsError, setDetailsError] = useState("");

// Carga los campeones una sola vez cuando se monta el componente.
useEffect(() => {
async function fetchChampions() {
    const { data, error } = await supabase
    .from("champions")
    .select("*")
    .order("name", { ascending: true });

    if (error) {
    setError("Could not load champions. Please try again.");
    setLoading(false);
    return;
    }

    setChampions(data ?? []);
    setLoading(false);
}

fetchChampions();
}, []);

// Calcula los campeones que coinciden con la búsqueda y el filtro.
const filteredChampions = useMemo(() => {
return champions.filter((champion) => {
    const matchesSearch = champion.name
    .toLowerCase()
    .includes(search.toLowerCase());

    const matchesClass =
    selectedClass === "All" ||
    champion.tags?.includes(selectedClass);

    return matchesSearch && matchesClass;
});
}, [champions, search, selectedClass]);

// Recupera los detalles del campeón seleccionado desde Riot Data Dragon.
useEffect(() => {
if (!selectedChampion) {
    setChampionDetails(null);
    return;
}

let cancelled = false;

async function fetchChampionDetails() {
    setDetailsLoading(true);
    setDetailsError("");
    setChampionDetails(null);

    try {
    // Utilizamos la versión guardada en Supabase.
    let version = selectedChampion!.version;

    // Si no hay versión guardada, consultamos la última disponible.
    if (!version) {
        const versionsResponse = await fetch(
        "https://ddragon.leagueoflegends.com/api/versions.json"
        );

        if (!versionsResponse.ok) {
        throw new Error("Could not retrieve Data Dragon version.");
        }

        const versions: string[] = await versionsResponse.json();
        version = versions[0];
    }

    // Solicitamos los datos completos del campeón en inglés.
    const response = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion/${selectedChampion!.id}.json`
    );

    if (!response.ok) {
        throw new Error("Could not retrieve champion information.");
    }

    const result: ChampionDetailResponse = await response.json();
    const details = result.data[selectedChampion!.id];

    if (!details) {
        throw new Error("Champion information was not found.");
    }

    if (!cancelled) {
        setChampionDetails(details);
    }
    } catch {
    if (!cancelled) {
        setDetailsError(
        "Could not load champion details. Please try again."
        );
    }
    } finally {
    if (!cancelled) {
        setDetailsLoading(false);
    }
    }
}

fetchChampionDetails();

return () => {
    cancelled = true;
};
}, [selectedChampion]);

// Cierra la ficha cuando se pulsa Escape.
useEffect(() => {
function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
    setSelectedChampion(null);
    }
}

window.addEventListener("keydown", handleKeyDown);

return () => {
    window.removeEventListener("keydown", handleKeyDown);
};
}, []);

// Devuelve la URL de una imagen de habilidad de Data Dragon.
function getAbilityImage(imageName: string) {
const version =
    championDetails && selectedChampion?.version
    ? selectedChampion.version
    : "16.24.1";

return `https://ddragon.leagueoflegends.com/cdn/${version}/img/spell/${imageName}`;
}

// Devuelve la URL del icono de la pasiva.
function getPassiveImage(imageName: string) {
const version = selectedChampion?.version || "16.24.1";

return `https://ddragon.leagueoflegends.com/cdn/${version}/img/passive/${imageName}`;
}

// Formatea las descripciones eliminando las etiquetas HTML de Data Dragon.
function cleanDescription(description: string) {
return description
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

// Formatea los valores de las estadísticas.
function formatStat(value: number) {
return Number(value.toFixed(2)).toString();
}

return (
<div className="champions-layout">
    <main className="champions-page">

    {/* Cabecera con botón de vuelta, título y contador. */}
    <header className="champions-header">
        <div>
        <button
            className="champions-back-button"
            onClick={() => navigate("/dashboard")}
        >
            <ArrowLeft size={17} />
            <span>Back to Dashboard</span>
        </button>

        <span className="champions-eyebrow">
            TEAM MANAGEMENT
        </span>

        <h1>Champions</h1>

        <p>
            Explore the League of Legends champion roster.
        </p>
        </div>

        {/* Número total de campeones almacenados en Supabase. */}
        <div className="champions-total">
        <Swords size={19} />
        <span>{champions.length} Champions</span>
        </div>
    </header>

    {/* Buscador y filtros por clase. */}
    <section className="champions-toolbar">
        <div className="champions-search">
        <Search size={19} />

        <input
            type="text"
            placeholder="Search champions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
        </div>

        <div className="champions-filters">
        {CHAMPION_CLASSES.map((championClass) => (
            <button
            key={championClass}
            className={
                selectedClass === championClass ? "active" : ""
            }
            onClick={() => setSelectedClass(championClass)}
            >
            {championClass}
            </button>
        ))}
        </div>
    </section>

    {/* Mensaje mostrado mientras se recuperan los datos. */}
    {loading && (
        <div className="champions-message">
        Loading champions...
        </div>
    )}

    {/* Mensaje de error si falla la consulta a Supabase. */}
    {error && (
        <div className="champions-message champions-error">
        {error}
        </div>
    )}

    {/* Resultados mostrados cuando termina la carga. */}
    {!loading && !error && (
        <>
        <div className="champions-results">
            Showing {filteredChampions.length} champions
        </div>

        {/* Cuadrícula de tarjetas de campeones. */}
        <section className="champions-grid">
            {filteredChampions.map((champion) => (
            <article
                className="champion-card"
                key={champion.id}
                onClick={() => setSelectedChampion(champion)}
                onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedChampion(champion);
                }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View ${champion.name} details`}
            >
                {champion.image_url ? (
                <img
                    src={champion.image_url}
                    alt={champion.name}
                    loading="lazy"
                />
                ) : (
                <div className="champion-image-placeholder">
                    <Swords size={28} />
                </div>
                )}

                <div className="champion-info">
                <h3>{champion.name}</h3>
                <span>
                    {champion.tags?.join(" · ") || "Champion"}
                </span>
                </div>
            </article>
            ))}
        </section>

        {filteredChampions.length === 0 && (
            <div className="champions-message">
            No champions found.
            </div>
        )}
        </>
    )}
    </main>

    {/* Modal con toda la información del campeón seleccionado. */}
    {selectedChampion && (
    <div
        className="champion-modal-overlay"
        onClick={() => setSelectedChampion(null)}
    >
        <section
        className="champion-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${selectedChampion.name} details`}
        >
        <button
            className="champion-modal-close"
            onClick={() => setSelectedChampion(null)}
            aria-label="Close champion details"
        >
            <X size={23} />
        </button>

        {detailsLoading && (
            <div className="champion-modal-loading">
            <LoaderCircle size={36} className="champion-loading-icon" />
            <p>Loading champion information...</p>
            </div>
        )}

        {detailsError && (
            <div className="champions-message champions-error">
            {detailsError}
            </div>
        )}

        {championDetails && (
            <>
            {/* Portada e información general. */}
            <div
                className="champion-modal-hero"
                style={{
                backgroundImage: `linear-gradient(90deg, rgba(17,19,28,0.98) 0%, rgba(17,19,28,0.78) 50%, rgba(17,19,28,0.12) 100%), url(https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${championDetails.id}_0.jpg)`,
                }}
            >
                <div className="champion-modal-hero-content">
                <span className="champions-eyebrow">
                    CHAMPION PROFILE
                </span>

                <h2>{championDetails.name}</h2>

                <h3>{championDetails.title}</h3>

                <div className="champion-modal-tags">
                    {championDetails.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                    ))}
                </div>

                <p>{championDetails.lore}</p>
                </div>
            </div>

            <div className="champion-modal-content">

                {/* Estadísticas base y crecimiento por nivel. */}
                <section className="champion-detail-section">
                <div className="champion-section-heading">
                    <Activity size={20} />
                    <div>
                    <h3>Champion Stats</h3>
                    <p>Base stats and growth per level</p>
                    </div>
                </div>

                <div className="champion-stats-grid">
                    {STAT_LABELS.map((stat) => {
                    const Icon = stat.icon;
                    const value = championDetails.stats[stat.key];
                    const growth = "growth" in stat
                        ? championDetails.stats[stat.growth]
                        : null;

                    return (
                        <div className="champion-stat-card" key={stat.key}>
                        <div className="champion-stat-name">
                            <Icon size={17} />
                            <span>{stat.label}</span>
                        </div>

                        <strong>{formatStat(value)}</strong>

                        {growth !== null && (
                            <span className="champion-stat-growth">
                            +{formatStat(growth)} per level
                            </span>
                        )}
                        </div>
                    );
                    })}
                </div>
                </section>

                {/* Pasiva y habilidades del campeón. */}
                <section className="champion-detail-section">
                <div className="champion-section-heading">
                    <Zap size={20} />
                    <div>
                    <h3>Abilities</h3>
                    <p>Passive and champion abilities</p>
                    </div>
                </div>

                <div className="champion-abilities-list">

                    {/* Habilidad pasiva. */}
                    <article className="champion-ability-card">
                    <div className="champion-ability-icon">
                        <img
                        src={getPassiveImage(
                            championDetails.passive.image.full
                        )}
                        alt={championDetails.passive.name}
                        />
                        <span>P</span>
                    </div>

                    <div className="champion-ability-info">
                        <span className="champion-ability-type">
                        PASSIVE
                        </span>
                        <h4>{championDetails.passive.name}</h4>
                        <p>
                        {cleanDescription(
                            championDetails.passive.description
                        )}
                        </p>
                    </div>
                    </article>

                    {/* Habilidades Q, W, E y R. */}
                    {championDetails.spells.map((spell, index) => (
                    <article
                        className="champion-ability-card"
                        key={spell.id}
                    >
                        <div className="champion-ability-icon">
                        <img
                            src={getAbilityImage(spell.image.full)}
                            alt={spell.name}
                        />
                        <span>{["Q", "W", "E", "R"][index]}</span>
                        </div>

                        <div className="champion-ability-info">
                        <span className="champion-ability-type">
                            {["Q", "W", "E", "R"][index]} ABILITY
                        </span>

                        <h4>{spell.name}</h4>

                        <p>
                            {cleanDescription(spell.description)}
                        </p>

                        <div className="champion-ability-details">
                            {spell.cooldown && (
                            <span>
                                Cooldown: {spell.cooldown.join(" / ")} s
                            </span>
                            )}

                            {spell.cost && (
                            <span>
                                Cost: {spell.cost.join(" / ")}
                            </span>
                            )}
                        </div>
                        </div>
                    </article>
                    ))}
                </div>
                </section>
            </div>
            </>
        )}
        </section>
    </div>
    )}
</div>
);
}

export default Champions;
