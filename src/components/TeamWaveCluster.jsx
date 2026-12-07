import { useEffect, useRef, useState } from 'react';

const STAGE_WIDTH = 1200;
const STAGE_HEIGHT = 590;

const WAVE_MEMBERS = [
  {
    id: 'valentina-gutierrez',
    name: 'Valentina Gutierrez',
    role: 'M.V.Z Gestora de Alianzas',
    image: '/team/valentina-gutierrez.png',
    cx: 235,
    cy: 400,
    r: 92,
    delayMs: 140,
    floatDelay: '0s',
    floatDuration: '5.1s',
    imgClass: 'w-[94%] scale-[1.03] translate-y-[2%]'
  },
  {
    id: 'cesar-munoz',
    name: 'César Muñoz Cadavid',
    role: 'MSc, PhD. Dir. Científico',
    image: '/team/cesar-munoz.png',
    cx: 486,
    cy: 222,
    r: 122,
    delayMs: 320,
    floatDelay: '-1.3s',
    floatDuration: '5.6s',
    imgClass: 'w-[98%] scale-[1.04] translate-y-[2%]'
  },
  {
    id: 'valentina-castano',
    name: 'Valentina Castaño',
    role: 'M.V. Coord. Alianzas',
    image: '/team/valentina-castano.png',
    cx: 710,
    cy: 372,
    r: 112,
    delayMs: 520,
    floatDelay: '-2.6s',
    floatDuration: '5.3s',
    imgClass: 'w-[96%] scale-[1.02] translate-y-[3%]'
  },
  {
    id: 'diego-sanchez',
    name: 'Diego Sánchez',
    role: 'M.V. Líder de Alianzas',
    image: '/team/diego-sanchez.png',
    cx: 952,
    cy: 224,
    r: 116,
    delayMs: 720,
    floatDelay: '-3.8s',
    floatDuration: '5.5s',
    imgClass: 'w-[94%] scale-[1.02] translate-y-[2%]'
  }
];

const FLOATING_ACCENTS = [
  { kind: 'ring', x: 64, y: 492, size: 44, border: 'border-[4px] border-[#262626]', delayMs: 40, floatDelay: '-0.4s', duration: '4.9s' },
  { kind: 'dot', x: 116, y: 238, size: 58, bg: 'bg-[#6D28D9]', delayMs: 90, floatDelay: '-1.9s', duration: '5.4s' },
  { kind: 'ring', x: 274, y: 178, size: 50, border: 'border-[4px] border-[#4B5563]', delayMs: 220, floatDelay: '-3.1s', duration: '5.0s' },
  { kind: 'dot', x: 398, y: 406, size: 36, bg: 'bg-[#6D28D9]', delayMs: 360, floatDelay: '-0.9s', duration: '4.7s' },
  { kind: 'ring', x: 506, y: 500, size: 48, border: 'border-[4px] border-[#4B5563]', delayMs: 440, floatDelay: '-2.4s', duration: '5.6s' },
  { kind: 'dot', x: 684, y: 140, size: 40, bg: 'bg-[#6D28D9]', delayMs: 500, floatDelay: '-1.1s', duration: '5.2s' },
  { kind: 'dot', x: 866, y: 452, size: 58, bg: 'bg-[#6D28D9]', delayMs: 680, floatDelay: '-3.5s', duration: '5.5s' },
  { kind: 'ring', x: 966, y: 76, size: 46, border: 'border-[4px] border-[#4B5563]', delayMs: 780, floatDelay: '-2.0s', duration: '4.8s' },
  { kind: 'dot', x: 1106, y: 142, size: 62, bg: 'bg-[#6D28D9]', delayMs: 850, floatDelay: '-0.7s', duration: '5.3s' },
  { kind: 'ring', x: 1094, y: 408, size: 48, border: 'border-[4px] border-[#4B5563]', delayMs: 920, floatDelay: '-2.9s', duration: '5.1s' }
];

/**
 * Builds a smooth concave metaball bridge path connecting two circles in SVG space.
 * Anchors endpoints inside both circle interiors so connectors tuck cleanly behind circles.
 */
function buildMetaballBridge(a, b, waistRatio = 0.25) {
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;

  const ax = a.cx + 0.54 * a.r * ux;
  const ay = a.cy + 0.54 * a.r * uy;
  const sa = 0.72 * a.r;

  const bx = b.cx - 0.54 * b.r * ux;
  const by = b.cy - 0.54 * b.r * uy;
  const sb = 0.72 * b.r;

  const p1a = `${(ax + sa * nx).toFixed(1)},${(ay + sa * ny).toFixed(1)}`;
  const p1b = `${(ax - sa * nx).toFixed(1)},${(ay - sa * ny).toFixed(1)}`;
  const p2a = `${(bx + sb * nx).toFixed(1)},${(by + sb * ny).toFixed(1)}`;
  const p2b = `${(bx - sb * nx).toFixed(1)},${(by - sb * ny).toFixed(1)}`;

  const rim1x = a.cx + a.r * ux;
  const rim1y = a.cy + a.r * uy;
  const rim2x = b.cx - b.r * ux;
  const rim2y = b.cy - b.r * uy;
  const midX = (rim1x + rim2x) / 2;
  const midY = (rim1y + rim2y) / 2;
  const wMid = Math.min(a.r, b.r) * waistRatio;
  const handleDist = dist * 0.14;

  const cp1a = `${(midX - ux * handleDist + nx * wMid * 0.55).toFixed(1)},${(midY - uy * handleDist + ny * wMid * 0.55).toFixed(1)}`;
  const cp2a = `${(midX + ux * handleDist + nx * wMid * 0.55).toFixed(1)},${(midY + uy * handleDist + ny * wMid * 0.55).toFixed(1)}`;
  const cp2b = `${(midX + ux * handleDist - nx * wMid * 0.55).toFixed(1)},${(midY + uy * handleDist - ny * wMid * 0.55).toFixed(1)}`;
  const cp1b = `${(midX - ux * handleDist - nx * wMid * 0.55).toFixed(1)},${(midY - uy * handleDist - ny * wMid * 0.55).toFixed(1)}`;

  return `M ${p1a} C ${cp1a} ${cp2a} ${p2a} L ${p2b} C ${cp2b} ${cp1b} ${p1b} Z`;
}

const METABALL_BRIDGES = [
  { path: buildMetaballBridge(WAVE_MEMBERS[0], WAVE_MEMBERS[1]), delayMs: 220 },
  { path: buildMetaballBridge(WAVE_MEMBERS[1], WAVE_MEMBERS[2]), delayMs: 420 },
  { path: buildMetaballBridge(WAVE_MEMBERS[2], WAVE_MEMBERS[3]), delayMs: 620 }
];

function MemberCirclePortrait({ member, showBackdrop = true }) {
  return (
    <div className="relative w-full aspect-square select-none">
      {/* On mobile standalone circles, render backdrop directly; on desktop SVG molecule draws unified backdrop */}
      {showBackdrop && (
        <div className="absolute inset-0 rounded-full bg-[#320389] shadow-[0_18px_40px_rgba(43,1,124,0.22)]" />
      )}
      {/* Portrait container: head rises naturally above top rim, lower torso clipped along bottom semicircle arc */}
      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden rounded-b-full pointer-events-none flex justify-center items-start"
        style={{ top: '-18%' }}
      >
        <img
          src={member.image}
          alt={`${member.name} - ${member.role}`}
          loading="lazy"
          className={`h-full object-cover object-top drop-shadow-[0_6px_14px_rgba(0,0,0,0.18)] ${member.imgClass}`}
        />
      </div>
    </div>
  );
}

export default function TeamWaveCluster() {
  const sectionRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const userScrolledRef = useRef(false);
  // Sin IntersectionObserver (navegadores muy antiguos) se muestra directamente
  const [hasEntered, setHasEntered] = useState(() => typeof IntersectionObserver === 'undefined');

  const centerOnMobile = (smooth = false) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    if (window.innerWidth >= 768) return; // Only on mobile/tablet responsive

    const scrollWidth = track.scrollWidth;
    const clientWidth = track.clientWidth;
    if (scrollWidth <= clientWidth) return;

    // Center on César Muñoz & the center ring (X ≈ 506 out of STAGE_WIDTH 1200)
    const centerSVGX = 506;
    const centerRatio = centerSVGX / STAGE_WIDTH;
    const targetScrollLeft = (scrollWidth * centerRatio) - (clientWidth / 2);
    const scrollPos = Math.max(0, targetScrollLeft);

    if (smooth) {
      track.scrollTo({ left: scrollPos, behavior: 'smooth' });
    } else {
      track.scrollLeft = scrollPos;
    }
  };

  useEffect(() => {
    // Initial centering immediately and after layout settles
    centerOnMobile(false);
    const t1 = setTimeout(() => {
      if (!userScrolledRef.current) centerOnMobile(false);
    }, 80);
    const t2 = setTimeout(() => {
      if (!userScrolledRef.current) centerOnMobile(false);
    }, 300);

    const handleResize = () => {
      if (!userScrolledRef.current) centerOnMobile(false);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          // As user scrolls down and section enters the viewport, ensure it starts centered
          if (!userScrolledRef.current) {
            centerOnMobile(false);
          }
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleScrollWave = (direction) => {
    userScrolledRef.current = true;
    const track = scrollTrackRef.current;
    if (!track) return;
    const step = Math.max(240, track.clientWidth * 0.72);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Equipo directivo y de alianzas OSD"
      className="w-full bg-white py-10 sm:py-16 md:py-20 px-2 sm:px-6 overflow-hidden border-b border-gray-100"
    >
      <div className="max-w-[1400px] mx-auto relative">
        {/* Mobile Horizontal Navigation Arrows (< md) */}
        <button
          type="button"
          onClick={() => handleScrollWave(-1)}
          aria-label="Desplazar equipo a la izquierda"
          className="md:hidden w-9 h-9 rounded-full bg-white/95 hover:bg-[#320389] text-[#320389] hover:text-white border border-purple-200 shadow-md flex items-center justify-center absolute left-1 top-1/2 -translate-y-1/2 z-30 transition-colors cursor-pointer"
        >
          <span className="font-black text-base leading-none">‹</span>
        </button>
        <button
          type="button"
          onClick={() => handleScrollWave(1)}
          aria-label="Desplazar equipo a la derecha"
          className="md:hidden w-9 h-9 rounded-full bg-white/95 hover:bg-[#320389] text-[#320389] hover:text-white border border-purple-200 shadow-md flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 z-30 transition-colors cursor-pointer"
        >
          <span className="font-black text-base leading-none">›</span>
        </button>

        {/* Navigable Horizontal Scroll Track on Responsive (< md), Full-Width Stage on Desktop (md+) */}
        <div
          ref={scrollTrackRef}
          onTouchStart={() => { userScrolledRef.current = true; }}
          onMouseDown={() => { userScrolledRef.current = true; }}
          className="overflow-x-auto md:overflow-visible scroll-smooth py-4 md:py-0 px-6 md:px-0"
          style={{ scrollbarWidth: 'thin' }}
        >
          <div
            className="relative w-full min-w-[860px] md:min-w-0 select-none"
            style={{ aspectRatio: `${STAGE_WIDTH} / ${STAGE_HEIGHT}` }}
          >
            {/* Floating Solid Purple Dots & Gray Hollow Rings (Independent Multi-Axis Motion) */}
            {FLOATING_ACCENTS.map((accent, idx) => (
              <div
                key={idx}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
                style={{
                  left: `${(accent.x / STAGE_WIDTH) * 100}%`,
                  top: `${(accent.y / STAGE_HEIGHT) * 100}%`,
                  width: `${(accent.size / STAGE_WIDTH) * 100}%`,
                  aspectRatio: '1 / 1',
                  opacity: hasEntered ? 1 : 0,
                  transform: hasEntered
                    ? 'translate3d(0, 0, 0) scale(1)'
                    : 'translate3d(-42px, 32px, 0) scale(0.75)',
                  transition: 'opacity 700ms ease-out, transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${accent.delayMs}ms`
                }}
              >
                <div
                  className={`w-full aspect-square rounded-full ${
                    idx % 2 === 0 ? 'animate-wave-float' : 'animate-wave-float-alt'
                  } ${accent.kind === 'dot' ? `${accent.bg} shadow-sm` : accent.border}`}
                  style={{
                    animationDelay: accent.floatDelay,
                    animationDuration: accent.duration
                  }}
                />
              </div>
            ))}

            {/* Cohesive Connected Molecule (Unified SVG Circles + Bridges + Locked Portraits) */}
            <div className="absolute inset-0 animate-wave-float-gentle">
              {/* Single Unified SVG: subtle lighter purple (#4B259A) connectors behind dark purple (#320389) circles */}
              <svg
                viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
                className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
                style={{ filter: 'drop-shadow(0 14px 28px rgba(43, 1, 124, 0.22))' }}
                aria-hidden="true"
              >
                <g fill="#4B259A">
                  {METABALL_BRIDGES.map((bridge, idx) => (
                    <path
                      key={`bridge-${idx}`}
                      d={bridge.path}
                      style={{
                        opacity: hasEntered ? 1 : 0,
                        transform: hasEntered
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(-36px, 24px, 0)',
                        transition: 'opacity 700ms ease-out, transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: `${bridge.delayMs}ms`
                      }}
                    />
                  ))}
                </g>
                <g fill="#320389">
                  {WAVE_MEMBERS.map((member) => (
                    <circle
                      key={`circle-${member.id}`}
                      cx={member.cx}
                      cy={member.cy}
                      r={member.r}
                      style={{
                        opacity: hasEntered ? 1 : 0,
                        transform: hasEntered
                          ? 'translate3d(0, 0, 0)'
                          : 'translate3d(-36px, 24px, 0)',
                        transition: 'opacity 700ms ease-out, transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                        transitionDelay: `${member.delayMs}ms`
                      }}
                    />
                  ))}
                </g>
              </svg>

              {/* 4 Team Member Portraits & Captions aligned pixel-perfect over the unified SVG circles */}
              {WAVE_MEMBERS.map((member) => {
                const widthPct = ((member.r * 2) / STAGE_WIDTH) * 100;
                return (
                  <div
                    key={member.id}
                    className="absolute -translate-x-1/2 z-20 flex flex-col items-center text-center"
                    style={{
                      left: `${(member.cx / STAGE_WIDTH) * 100}%`,
                      top: `${((member.cy - member.r) / STAGE_HEIGHT) * 100}%`,
                      width: `${widthPct}%`,
                      opacity: hasEntered ? 1 : 0,
                      transform: hasEntered
                        ? 'translate3d(0, 0, 0)'
                        : 'translate3d(-36px, 24px, 0)',
                      transition: 'opacity 700ms ease-out, transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
                      transitionDelay: `${member.delayMs}ms`
                    }}
                  >
                    <MemberCirclePortrait member={member} showBackdrop={false} />

                    {/* Member Caption directly beneath each circle */}
                    <div className="mt-3 sm:mt-4 px-1 whitespace-nowrap">
                      <h3 className="text-[12px] sm:text-[13px] lg:text-[15px] font-bold text-[#1F2937] leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-[10.5px] sm:text-[11.5px] lg:text-[13.5px] font-semibold text-[#374151] leading-snug mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Subtle Mobile Swipe Hint (< md) */}
        <p className="md:hidden text-center text-[11px] font-medium text-gray-400 mt-1 select-none">
          Desliza horizontalmente o usa las flechas para explorar el equipo
        </p>
      </div>
    </section>
  );
}
