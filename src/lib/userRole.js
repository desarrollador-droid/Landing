// Rol del visitante: 'vet' (médico veterinario) u 'owner' (propietario de mascota).
// Algunas rutas fijan el rol; en el resto se usa el último rol guardado.

const OWNER_PATHS = [
  '/prueba-fecal-para-mascotas',
  '/conocenos-propietarios',
  '/test-disbiosis-mascotas',
  '/prueba-microbiota-una-solucion-en-la-salud-animal',
];

const VET_EXACT_PATHS = ['/', '/veterinarios'];

const VET_PATH_PREFIXES = [
  '/clinica',
  '/biologia-molecular',
  '/servicios',
  '/investigacion',
  '/noticias',
  '/preguntas-frecuentes',
  '/contacto',
];

function normalize(pathname) {
  return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

/** Rol que impone la ruta actual, o null si la ruta no fija ninguno. */
export function getForcedRole(pathname) {
  const path = normalize(pathname);
  if (OWNER_PATHS.includes(path)) return 'owner';
  if (VET_EXACT_PATHS.includes(path) || VET_PATH_PREFIXES.some((p) => path.startsWith(p))) return 'vet';
  return null;
}

/** Rol efectivo para la ruta: el que fija la ruta o, si no, el último guardado. */
export function getUserRole(pathname) {
  const forced = getForcedRole(pathname);
  if (forced) return forced;
  try {
    return localStorage.getItem('userRole') || 'vet';
  } catch {
    return 'vet';
  }
}

/** Guarda el rol que fija la ruta (si lo hay) para las páginas que no fijan ninguno. */
export function persistForcedRole(pathname) {
  const forced = getForcedRole(pathname);
  if (!forced) return;
  try {
    localStorage.setItem('userRole', forced);
  } catch {
    /* almacenamiento no disponible */
  }
}
