import React from 'react';

interface IconProps {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * 1. Industrisvetsning: Welding torch with electrical arc spark and steel base
 */
export function IndustrisvetsningIcon({ color = '#ea580c', size = 44, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', ...style }}
    >
      {/* Base steel plate */}
      <line x1="6" y1="36" x2="38" y2="36" strokeWidth="2.5" />
      <line x1="22" y1="36" x2="22" y2="26" strokeWidth="2.5" />

      {/* Torch handle & body angled down towards weld point */}
      <line x1="8" y1="6" x2="16" y2="14" strokeWidth="3" />
      <path d="M16 14L25 23L22 26L13 17Z" fill="rgba(234,88,12,0.12)" strokeWidth="1.8" />
      
      {/* Nozzle tip */}
      <path d="M25 23L27 26" strokeWidth="2.2" />

      {/* Arc & sparks at weld joint */}
      <circle cx="25" cy="30" r="2" fill={color} stroke="none" />
      <path d="M25 24V22" />
      <path d="M30 28L34 27" />
      <path d="M19 28L15 27" />
      <path d="M29 33L33 35" />
      <path d="M20 33L16 35" />
    </svg>
  );
}

/**
 * 2. Järnvägssvetsning: Railway tracks with sleepers and maintenance spark
 */
export function JarnvagssvetsningIcon({ color = '#ea580c', size = 44, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', ...style }}
    >
      {/* Heavy Parallel Rails */}
      <line x1="12" y1="38" x2="15" y2="6" strokeWidth="2.4" />
      <line x1="32" y1="38" x2="29" y2="6" strokeWidth="2.4" />

      {/* Sleepers / Cross ties */}
      <line x1="8" y1="34" x2="36" y2="34" strokeWidth="2.2" />
      <line x1="10" y1="26" x2="34" y2="26" strokeWidth="2.2" />
      <line x1="11" y1="18" x2="33" y2="18" strokeWidth="2.2" />
      <line x1="13" y1="10" x2="31" y2="10" strokeWidth="2.2" />

      {/* Central Welding Arc / Precision Point */}
      <circle cx="22" cy="22" r="2" fill={color} stroke="none" />
      <path d="M22 17V15" />
      <path d="M22 27V29" />
      <path d="M17 22H15" />
      <path d="M27 22H29" />
    </svg>
  );
}

/**
 * 3. Kvalitetssäkring: Quality Shield / ISO inspection certificate badge with checkmark
 */
export function KvalitetssakringIcon({ color = '#ea580c', size = 44, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', ...style }}
    >
      {/* Shield Outline */}
      <path
        d="M22 5L36 10.5V20.5C36 29.5 29.8 36.5 22 39C14.2 36.5 8 29.5 8 20.5V10.5L22 5Z"
        fill="rgba(234,88,12,0.06)"
        strokeWidth="2"
      />

      {/* Verified Checkmark */}
      <polyline points="15 22 20 27 29 17" strokeWidth="2.5" />

      {/* Inspection ruler marks at top */}
      <line x1="15" y1="12" x2="29" y2="12" strokeDasharray="1.5 2" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * 4. Fälgrenovering: High-precision alloy wheel rim
 */
export function FalgrenoveringIcon({ color = '#ea580c', size = 44, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', ...style }}
    >
      {/* Outer Rim Lip */}
      <circle cx="22" cy="22" r="16" strokeWidth="2.2" />
      <circle cx="22" cy="22" r="13" strokeWidth="1.4" strokeDasharray="3 2" />

      {/* Center Hub */}
      <circle cx="22" cy="22" r="4.5" fill="rgba(234,88,12,0.15)" strokeWidth="2" />
      <circle cx="22" cy="22" r="1.5" fill={color} stroke="none" />

      {/* Symmetric Spokes */}
      <line x1="22" y1="6" x2="22" y2="17.5" strokeWidth="1.8" />
      <line x1="22" y1="26.5" x2="22" y2="38" strokeWidth="1.8" />
      <line x1="6" y1="22" x2="17.5" y2="22" strokeWidth="1.8" />
      <line x1="26.5" y1="22" x2="38" y2="22" strokeWidth="1.8" />

      <line x1="11" y1="11" x2="19" y2="19" strokeWidth="1.6" />
      <line x1="25" y1="25" x2="33" y2="33" strokeWidth="1.6" />
      <line x1="11" y1="33" x2="19" y2="25" strokeWidth="1.6" />
      <line x1="25" y1="19" x2="33" y2="11" strokeWidth="1.6" />
    </svg>
  );
}

export function ServiceIcon({ type, color = '#ea580c', size = 44 }: { type: string; color?: string; size?: number }) {
  switch (type) {
    case 'industrisvetsning':
    case 'nybyggnation':
    case 'smahusbyggnation':
      return <IndustrisvetsningIcon color={color} size={size} />;
    case 'jarnvagssvetsning':
    case 'renovering':
      return <JarnvagssvetsningIcon color={color} size={size} />;
    case 'kvalitetssakring':
    case 'ombyggnation':
      return <KvalitetssakringIcon color={color} size={size} />;
    case 'falgrenovering':
    case 'totalentreprenad':
      return <FalgrenoveringIcon color={color} size={size} />;
    default:
      return <IndustrisvetsningIcon color={color} size={size} />;
  }
}

export default ServiceIcon;
