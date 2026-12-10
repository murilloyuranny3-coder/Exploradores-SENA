import { useMemo, useState } from 'react';

interface FestiveFlagProps {
  enabled?: boolean;
}

const SNOWFLAKE_COUNT = 22;

export function ChristmasSnowfall({ enabled = true }: FestiveFlagProps) {
  const flakes = useMemo(() => {
    return Array.from({ length: SNOWFLAKE_COUNT }, (_, idx) => {
      const left = ((idx * 17 + 5) % 96) + 2;
      const size = 10 + (idx % 4) * 4;
      const duration = 11 + (idx % 6) * 2.5;
      const delay = -(idx * 1.4);
      const opacity = 0.35 + (idx % 3) * 0.18;
      return { id: idx, left, size, duration, delay, opacity };
    });
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="animate-snowfall absolute -top-8 text-sky-400/75 dark:text-slate-100/70"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            opacity: flake.opacity,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
            <path
              d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
          </svg>
        </div>
      ))}
    </div>
  );
}

const BULB_COLORS = [
  '#DC2626', // Christmas crimson
  '#059669', // Pine emerald
  '#F59E0B', // Warm gold
  '#0284C7', // Winter sky
  '#DC2626',
  '#F59E0B',
  '#059669',
];

export function HolidayLightsBorder({ enabled = true }: FestiveFlagProps) {
  if (!enabled) return null;

  const bulbs = Array.from({ length: 28 }, (_, i) => {
    const x = 22 + i * 43;
    const y = i % 2 === 0 ? 14 : 18;
    const color = BULB_COLORS[i % BULB_COLORS.length];
    const delay = `${(i % 5) * 0.45}s`;
    return { id: i, x, y, color, delay };
  });

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none w-full overflow-hidden select-none"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <svg
          viewBox="0 0 1200 28"
          className="h-6 w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,4 Q30,18 65,4 T130,4 T195,4 T260,4 T325,4 T390,4 T455,4 T520,4 T585,4 T650,4 T715,4 T780,4 T845,4 T910,4 T975,4 T1040,4 T1105,4 T1170,4 L1200,6"
            fill="none"
            className="stroke-emerald-800/50 dark:stroke-emerald-500/40"
            strokeWidth="1.8"
          />
          {bulbs.map((b) => (
            <g key={b.id}>
              <rect
                x={b.x - 2}
                y={b.y - 7}
                width="4"
                height="4"
                rx="1"
                className="fill-slate-600 dark:fill-slate-400"
              />
              <ellipse
                cx={b.x}
                cy={b.y + 1}
                rx="4.2"
                ry="6"
                fill={b.color}
                className="animate-holiday-twinkle"
                style={{ animationDelay: b.delay }}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function HolidayHollyCorner({
  enabled = true,
  className = '',
}: FestiveFlagProps & { className?: string }) {
  if (!enabled) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      className={`no-print pointer-events-none h-14 w-14 select-none ${className}`}
    >
      {/* Left holly leaf */}
      <path
        d="M52 22 C44 12, 30 14, 24 22 C30 24, 31 30, 28 34 C38 32, 46 28, 52 22 Z"
        className="fill-emerald-700 dark:fill-emerald-500"
        opacity="0.88"
      />
      {/* Bottom holly leaf */}
      <path
        d="M56 26 C66 34, 66 48, 58 56 C54 50, 48 49, 44 52 C46 42, 50 32, 56 26 Z"
        className="fill-emerald-800 dark:fill-emerald-600"
        opacity="0.9"
      />
      {/* Leaf veins */}
      <path
        d="M50 22 L30 26 M56 28 L54 48"
        stroke="#A7F3D0"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Crimson berries */}
      <circle cx="52" cy="24" r="4.2" fill="#DC2626" />
      <circle cx="59" cy="29" r="3.8" fill="#B91C1C" />
      <circle cx="51" cy="31" r="3.6" fill="#EF4444" />
      {/* Tiny gold accent */}
      <circle cx="51" cy="22.8" r="1.1" fill="#FEF3C7" />
      <circle cx="58" cy="27.8" r="1" fill="#FEF3C7" />
    </svg>
  );
}

export function HolidayScienceTree({ enabled = true }: FestiveFlagProps) {
  if (!enabled) return null;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className="no-print h-24 w-24 shrink-0 select-none"
    >
      {/* Tree trunk */}
      <rect x="53" y="92" width="14" height="16" rx="2" fill="#92400E" />
      {/* Pine tiers */}
      <polygon points="60,18 34,50 86,50" className="fill-emerald-700 dark:fill-emerald-600" />
      <polygon points="60,36 26,72 94,72" className="fill-emerald-800 dark:fill-emerald-700" />
      <polygon points="60,54 18,94 102,94" className="fill-emerald-900 dark:fill-emerald-800" />
      {/* Garland */}
      <path
        d="M42 46 Q60 54 78 46 M34 68 Q60 77 86 68 M26 88 Q60 98 94 88"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Star topper */}
      <polygon
        points="60,6 63,13 71,13 65,18 67,25 60,21 53,25 55,18 49,13 57,13"
        fill="#F59E0B"
      />
      {/* Baubles */}
      <circle cx="52" cy="42" r="3.5" fill="#DC2626" />
      <circle cx="70" cy="62" r="3.8" fill="#0284C7" />
      <circle cx="44" cy="66" r="3.5" fill="#FBBF24" />
      <circle cx="78" cy="84" r="4" fill="#DC2626" />
      <circle cx="40" cy="84" r="3.8" fill="#38BDF8" />
      <circle cx="60" cy="80" r="3.5" fill="#FBBF24" />
    </svg>
  );
}

export function WelcomeHolidayBanner() {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {!imgError ? (
        <img
          src="/assets/aistudio/S_mbolos_y_tradiciones_de_Navidad_94472b2d.png"
          alt="Bienvenida a la Navidad: Símbolos, Tradiciones y Valores — El Árbol de Navidad, La Corona de Adviento, Reunión y Convivencia, Fraternidad y Paz, El Nacimiento, Las Luces Navideñas, Esperanza y Alegría"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="block h-auto w-full object-contain"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-950 via-slate-900 to-red-950 px-6 py-12 text-center text-white">
          <HolidayScienceTree enabled />
          <p className="font-display text-2xl font-bold">
            Bienvenida a la Navidad: Símbolos, Tradiciones y Valores
          </p>
          <p className="max-w-xl text-sm text-slate-200">
            Fraternidad, paz, esperanza y alegría para compartir en comunidad durante estas fiestas.
          </p>
        </div>
      )}
    </figure>
  );
}
