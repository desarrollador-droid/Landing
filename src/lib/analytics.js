// Medición vía Google Tag Manager (GTM-5DM52LBK) con Consent Mode v2.
// El consentimiento por defecto y el snippet de GTM viven en index.html.
// Este módulo solo empuja datos al dataLayer; las etiquetas (GA4, Ads, Meta) se configuran en GTM.
//
// Eventos que recibe GTM:
//   virtual_page_view      → { page_title, page_location, page_path }   (cada cambio de ruta)
//   contacto_click         → { metodo, pagina, texto_enlace }           (WhatsApp / teléfono / email)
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
