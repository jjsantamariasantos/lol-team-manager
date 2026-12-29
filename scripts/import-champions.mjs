
import { createClient } from "@supabase/supabase-js";

// Cargamos las credenciales privadas desde el entorno local.
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables.");
}

// Cliente exclusivo para esta importación local.
// La clave privada nunca debe utilizarse en el frontend.
const supabase = createClient(supabaseUrl, supabaseKey);

// Obtenemos la versión más reciente publicada en Data Dragon.
const versionsResponse = await fetch(
  "https://ddragon.leagueoflegends.com/api/versions.json"
);

if (!versionsResponse.ok) {
  throw new Error("Could not retrieve Data Dragon versions.");
}

const versions = await versionsResponse.json();
const version = versions[0];

// Descargamos el catálogo en inglés.
const championsResponse = await fetch(
  `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`
);

if (!championsResponse.ok) {
  throw new Error("Could not retrieve champion data.");
}

const championData = await championsResponse.json();

// Transformamos los datos al formato de nuestra tabla.
const champions = Object.values(championData.data).map((champion) => ({
  id: champion.id,
  name: champion.name,
  title: champion.title,
  image_url: `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${champion.image.full}`,
  tags: champion.tags,
  version,
  updated_at: new Date().toISOString(),
}));

console.log(`Importing ${champions.length} champions...`);

// Insertamos o actualizamos los campeones existentes.
const { error } = await supabase
  .from("champions")
  .upsert(champions, { onConflict: "id" });

if (error) {
  throw new Error(`Supabase error: ${error.message}`);
}

console.log(`Successfully imported ${champions.length} champions.`);
console.log(`Data Dragon version: ${version}`);
