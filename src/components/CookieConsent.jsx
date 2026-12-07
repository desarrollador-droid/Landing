import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStoredConsent, saveConsent, OPEN_SETTINGS_EVENT } from '../lib/analytics';

function Toggle({ id, checked, onChange, disabled }) {
  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B017C] focus-visible:ring-offset-2 ${
        checked ? 'bg-[#2B017C]' : 'bg-gray-300'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(() => !getStoredConsent());
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    const open = () => {
      const current = getStoredConsent();
      setAnalytics(current ? current.analytics : true);
      setMarketing(current ? current.marketing : true);
      setShowSettings(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const decide = (choice) => {
    saveConsent(choice);
    setVisible(false);
    setShowSettings(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Preferencias de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4 font-sans animate-fadeIn"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-gray-100 bg-white p-5 sm:p-6 shadow-[0_8px_40px_rgba(0,0,0,0.18)]">
        <div className="flex items-start gap-3">
          <i className="fas fa-cookie-bite text-2xl text-[#2B017C] mt-0.5" aria-hidden="true"></i>
          <div className="flex-1">
            <h2 className="text-base sm:text-lg font-bold text-[#2B017C]">Usamos cookies</h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-600 leading-relaxed">
              Utilizamos cookies propias y de terceros (Google Analytics y Google Ads) para analizar el
              tráfico del sitio y mostrarte publicidad relevante. Puedes aceptarlas, rechazarlas o elegir
              cuáles permitir. Más información en nuestra{' '}
              <Link to="/politica-de-privacidad" className="font-semibold text-[#2B017C] underline">
                política de privacidad
              </Link>{' '}
              y{' '}
              <Link to="/proteccion-de-datos" className="font-semibold text-[#2B017C] underline">
                protección de datos
              </Link>
              .
            </p>
          </div>
        </div>

        {showSettings && (
          <div className="mt-4 divide-y divide-gray-100 rounded-xl border border-gray-100 bg-gray-50 px-4">
            <div className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-bold text-gray-800">Necesarias</p>
                <p className="text-xs text-gray-500">Imprescindibles para que el sitio funcione. Siempre activas.</p>
              </div>
              <Toggle id="cookie-necesarias" checked disabled onChange={() => {}} />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <label htmlFor="cookie-analitica" className="cursor-pointer">
                <p className="text-sm font-bold text-gray-800">Analítica</p>
                <p className="text-xs text-gray-500">Google Analytics: nos ayuda a entender cómo se usa el sitio para mejorarlo.</p>
              </label>
              <Toggle id="cookie-analitica" checked={analytics} onChange={setAnalytics} />
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <label htmlFor="cookie-marketing" className="cursor-pointer">
                <p className="text-sm font-bold text-gray-800">Publicidad</p>
                <p className="text-xs text-gray-500">Google Ads: mide nuestras campañas y muestra anuncios relevantes.</p>
              </label>
              <Toggle id="cookie-marketing" checked={marketing} onChange={setMarketing} />
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {showSettings ? (
            <button
              type="button"
              onClick={() => decide({ analytics, marketing })}
              className="rounded-full border-2 border-[#2B017C] px-5 py-2 text-sm font-bold text-[#2B017C] hover:bg-[#2B017C]/5 transition-colors"
            >
              Guardar preferencias
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="rounded-full px-5 py-2 text-sm font-bold text-gray-600 hover:text-[#2B017C] transition-colors"
            >
              Configurar
            </button>
          )}
          <button
            type="button"
            onClick={() => decide({ analytics: false, marketing: false })}
            className="rounded-full border-2 border-[#2B017C] px-5 py-2 text-sm font-bold text-[#2B017C] hover:bg-[#2B017C]/5 transition-colors"
          >
            Rechazar todas
          </button>
          <button
            type="button"
            onClick={() => decide({ analytics: true, marketing: true })}
            className="rounded-full bg-[#2B017C] px-5 py-2 text-sm font-bold text-white hover:bg-[#3d0aa8] transition-colors"
          >
            Aceptar todas
          </button>
        </div>
      </div>
    </div>
  );
}
