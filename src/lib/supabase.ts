
// Importamos createClient, la función oficial de Supabase
// que permite crear una instancia de conexión.
import { createClient } from '@supabase/supabase-js';

// Recuperamos la URL del proyecto desde las variables de entorno.
// Vite permite acceder a las variables VITE_ mediante import.meta.env.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

// Recuperamos la clave publicable del proyecto.
// Esta clave permite que el frontend se comunique con Supabase.
// Los permisos reales deben protegerse mediante las políticas RLS.
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Creamos y exportamos una única instancia del cliente.
// El resto de archivos importarán este mismo cliente
// para acceder a los servicios de Supabase.
export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
