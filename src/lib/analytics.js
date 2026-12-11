// Medición vía Google Tag Manager (GTM-5DM52LBK) con Consent Mode v2.
// El consentimiento por defecto y el snippet de GTM viven en index.html.
// Este módulo solo empuja datos al dataLayer; las etiquetas (GA4, Ads, Meta) se configuran en GTM.
//
// Eventos que recibe GTM:
//   virtual_page_view      → { page_title, page_location, page_path }   (cada cambio de ruta)
//   contacto_click         → { metodo, pagina, texto_enlace }           (WhatsApp / teléfono / email)
//   boton_click            → { boton_texto, boton_tipo, boton_destino, boton_seccion, pagina }
//                            (cualquier botón o enlace del sitio; ver initButtonClickTracking)
//   cookie_consent_update  → { consent_analytics, consent_marketing }   (al aceptar/rechazar)

export const CONSENT_KEY = 'osd_cookie_consent';
export const CONSENT_VERSION = 1;
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // volver a preguntar cada 12 meses
export const OPEN_SETTINGS_EVENT = 'osd:open-cookie-settings';

function gtag() {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...arguments);
  }
}

function pushDataLayer(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/** Devuelve { analytics, marketing, date, version } o null si no hay decisión vigente. */
export function getStoredConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const c = JSON.parse(raw);
    if (c.version !== CONSENT_VERSION) return null;
    if (!c.date || Date.now() - c.date > CONSENT_MAX_AGE_MS) return null;
    return c;
  } catch {
    return null;
  }
}

/** Guarda la decisión del usuario y la comunica a Google (Consent Mode v2). */
export function saveConsent({ analytics, marketing }) {
  const previous = getStoredConsent();
  const consent = { analytics: !!analytics, marketing: !!marketing, date: Date.now(), version: CONSENT_VERSION };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    /* almacenamiento no disponible: se aplica solo a esta sesión */
  }
  const ads = consent.marketing ? 'granted' : 'denied';
  gtag('consent', 'update', {
    analytics_storage: consent.analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  });
  // Permite a GTM disparar en ese momento las etiquetas que esperaban consentimiento (p. ej. píxel de Meta)
  pushDataLayer({
    event: 'cookie_consent_update',
    consent_analytics: consent.analytics,
    consent_marketing: consent.marketing,
  });
  // La analítica está concedida por defecto (ver index.html); solo estaba denegada si el usuario la había rechazado.
  // En ese caso la página vista de esta carga salió sin consentimiento, así que se reenvía al reactivarla.
  const analyticsWasDenied = previous ? !previous.analytics : false;
  if (consent.analytics && analyticsWasDenied) {
    lastTrackedHref = null;
    trackPageView(document.title, window.location.pathname);
  }
  return consent;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

let lastTrackedHref = null;

/** Envía una página vista (la SPA no recarga, así que se llama en cada cambio de ruta). */
export function trackPageView(title, path) {
  const href = window.location.href;
  if (href === lastTrackedHref) return; // evita duplicados (p. ej. StrictMode en desarrollo)
  lastTrackedHref = href;
  pushDataLayer({
    event: 'virtual_page_view',
    page_title: title,
    page_location: href,
    page_path: path,
  });
}

export function trackEvent(name, params = {}) {
  pushDataLayer({ event: name, ...params });
}

/** Un solo listener que mide los clics en WhatsApp, teléfono y correo de todo el sitio. */
export function initContactClickTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    let metodo = null;
    if (/wa\.me|whatsapp\.com/i.test(href)) metodo = 'whatsapp';
    else if (href.startsWith('tel:')) metodo = 'telefono';
    else if (href.startsWith('mailto:')) metodo = 'email';
    if (metodo) {
      trackEvent('contacto_click', {
        metodo,
        pagina: window.location.pathname,
        texto_enlace: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 100),
      });
    }
  });
}

const CLICKABLE = 'a[href], button, [role="button"], input[type="submit"], input[type="button"]';
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

/** Nombre legible del botón: data-track > texto visible > aria-label > title > alt de su imagen. */
function getButtonLabel(el) {
  return clean(
    el.getAttribute('data-track') ||
      el.innerText ||
      el.textContent ||
      el.value ||
      el.getAttribute('aria-label') ||
      el.getAttribute('title') ||
      el.querySelector('img[alt]')?.getAttribute('alt') ||
      '(sin texto)'
  ).slice(0, 100);
}

/** Zona de la página donde está el botón: data-track-section > header/footer/menú/diálogo > título de la sección. */
function getButtonSection(el) {
  const tagged = el.closest('[data-track-section]');
  if (tagged) return clean(tagged.getAttribute('data-track-section')).slice(0, 100);
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('nav')) return 'menu';
  if (el.closest('[role="dialog"]')) return clean(el.closest('[role="dialog"]').getAttribute('aria-label')) || 'dialogo';
  const section = el.closest('section');
  const heading = section && section.querySelector('h1, h2, h3');
  if (heading) return clean(heading.innerText || heading.textContent).slice(0, 100);
  if (section && section.id) return section.id;
  return 'contenido';
}

function getButtonType(el) {
  const href = el.tagName === 'A' ? el.getAttribute('href') || '' : '';
  if (!href) return 'boton';
  if (/wa\.me|whatsapp\.com/i.test(href)) return 'whatsapp';
  if (href.startsWith('tel:')) return 'telefono';
  if (href.startsWith('mailto:')) return 'email';
  if (href.startsWith('#')) return 'ancla';
  if (/\.pdf($|\?)/i.test(href)) return 'descarga_pdf';
  try {
    return new URL(href, window.location.href).origin === window.location.origin ? 'enlace_interno' : 'enlace_externo';
  } catch {
    return 'enlace_interno';
  }
}

/**
 * Un solo listener que mide los clics en TODOS los botones y enlaces del sitio (evento boton_click).
 * Para darle un nombre fijo a un botón: data-track="Nombre"; a una zona: data-track-section="Nombre".
 * Para excluir un elemento: data-track-ignore.
 */
export function initButtonClickTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const el = e.target.closest && e.target.closest(CLICKABLE);
      if (!el || el.closest('[data-track-ignore]')) return;
      const href = el.tagName === 'A' ? el.getAttribute('href') || '' : '';
      trackEvent('boton_click', {
        boton_texto: getButtonLabel(el),
        boton_tipo: getButtonType(el),
        boton_destino: href.slice(0, 100),
        boton_seccion: getButtonSection(el),
        pagina: window.location.pathname,
      });
    },
    true // fase de captura: se mide aunque el botón detenga la propagación del clic
  );
}
