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
      className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B017C] focus-visible:ring-offset-2 ${
        checked ? 'bg-[#2B017C]' : 'bg-gray-300'
      } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-3.5' : 'translate-x-0.5'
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
      // Esquina inferior izquierda. En móvil deja libre la columna derecha del botón de WhatsApp.
      className="fixed bottom-3 left-3 right-20 sm:right-auto sm:bottom-4 sm:left-4 sm:w-80 z-[60] font-sans animate-fadeIn"
    >
      <div className="rounded-xl border border-gray-100 bg-white p-3.5 shadow-[0_6px_24px_rgba(0,0,0,0.15)]">
        <p className="text-[11px] sm:text-xs text-gray-600 leading-snug">
          <i className="fas fa-cookie-bite text-[#2B017C] mr-1" aria-hidden="true"></i>
          Usamos cookies (Google Analytics y Google Ads) para analizar el tráfico y mejorar tu
          experiencia.{' '}
          <Link to="/politica-de-privacidad" className="font-semibold text-[#2B017C] underline">
            Más información
          </Link>
        </p>

        {showSettings && (
          <div className="mt-2.5 space-y-2 rounded-lg bg-gray-50 px-2.5 py-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold text-gray-700">Necesarias</span>
              <Toggle id="cookie-necesarias" checked disabled onChange={() => {}} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="cookie-analitica" className="text-[11px] font-bold text-gray-700 cursor-pointer">
                Analítica <span className="font-normal text-gray-500">(Google Analytics)</span>
              </label>
              <Toggle id="cookie-analitica" checked={analytics} onChange={setAnalytics} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="cookie-marketing" className="text-[11px] font-bold text-gray-700 cursor-pointer">
                Publicidad <span className="font-normal text-gray-500">(Google Ads)</span>
              </label>
              <Toggle id="cookie-marketing" checked={marketing} onChange={setMarketing} />
            </div>
          </div>
        )}

        <div className="mt-2.5 flex items-center gap-1.5">
          {showSettings ? (
            <button
              type="button"
              onClick={() => decide({ analytics, marketing })}
              className="mr-auto text-[11px] font-bold text-[#2B017C] underline hover:no-underline"
            >
              Guardar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="mr-auto text-[11px] font-bold text-gray-500 underline hover:text-[#2B017C]"
            >
              Configurar
            </button>
          )}
          <button
            type="button"
            onClick={() => decide({ analytics: false, marketing: false })}
            className="rounded-full border border-[#2B017C] px-3 py-1 text-[11px] font-bold text-[#2B017C] hover:bg-[#2B017C]/5 transition-colors"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => decide({ analytics: true, marketing: true })}
            className="rounded-full bg-[#2B017C] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#3d0aa8] transition-colors"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
