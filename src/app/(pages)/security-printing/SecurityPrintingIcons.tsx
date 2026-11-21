import React from "react";

type IconProps = { className?: string };

// 1. О производстве / Технологии изготовления (роборука / станок / лазер)
export function RobotArmIcon({ className = "w-7 h-7 text-white" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 19h16" />
      <path d="M7 19v-3l4-7" />
      <circle cx="11" cy="9" r="2" />
      <path d="M13 9l5 4" />
      <circle cx="18" cy="13" r="1.5" />
      <path d="M18 16l3 2m-2-4l3-2" />
    </svg>
  );
}

// 2. Защита банкнот (шестерёнка / микропечать / механизм)
export function GearProtectionIcon({ className = "w-7 h-7 text-white" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

// 3. Виды акцизных марок (4 капсулы в сетке 2x2 по дизайну Figma)
export function FourCapsulesIcon({ className = "w-7 h-7 text-white" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3.5" width="7" height="6.5" rx="3.25" />
      <rect x="14" y="3.5" width="7" height="6.5" rx="3.25" />
      <rect x="3" y="14" width="7" height="6.5" rx="3.25" />
      <rect x="14" y="14" width="7" height="6.5" rx="3.25" />
    </svg>
  );
}

// 4. Особенности и преимущества (контурная пятиконечная звезда)
export function StarFeatureIcon({ className = "w-7 h-7 text-white" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

// 5. Стратегическая значимость / Безопасность (щит с галочкой)
export function ShieldCheckIcon({ className = "w-7 h-7 text-white" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

// 6. Качество (драгоценный камень / кристалл / алмаз по дизайну Figma)
export function DiamondQualityIcon({ className = "w-8 h-8 text-[#00249C]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <polyline points="10 3 8 9 12 21 16 9 14 3" />
    </svg>
  );
}

// 7. Стабильность (глобус с параллелями и меридианами по дизайну Figma)
export function GlobeStabilityIcon({ className = "w-8 h-8 text-[#00249C]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
