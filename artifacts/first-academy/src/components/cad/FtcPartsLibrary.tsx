// ─── FTC Parts Library ────────────────────────────────────────────────────────
// Reusable SVG illustrations for common FTC robot components.
// Import FtcPartCard for a single component card, or FtcPartsGrid for a gallery.
// Used across CAD Academy C5–C10 wherever robot hardware is displayed.

import { useState } from 'react';
import { cn } from '@/lib/utils';

// ── Part definition ────────────────────────────────────────────────────────────

export interface FtcPart {
  id:          string;
  name:        string;
  category:    'motion' | 'transmission' | 'structural' | 'hardware';
  description: string;
  ftcUse:      string;
  svg:         React.ReactNode;
}

// ── SVG helpers ────────────────────────────────────────────────────────────────

const SVG = ({ children, viewBox = '0 0 80 80' }: { children: React.ReactNode; viewBox?: string }) => (
  <svg viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {children}
  </svg>
);

// ── Individual SVG illustrations ───────────────────────────────────────────────

const MotorSVG = () => (
  <SVG>
    {/* Motor body */}
    <rect x="10" y="22" width="48" height="36" rx="4" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* End bell */}
    <rect x="8" y="26" width="6" height="28" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Output shaft */}
    <rect x="58" y="36" width="14" height="8" rx="2" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5"/>
    {/* Shaft flat (D-profile hint) */}
    <rect x="64" y="36" width="8" height="2" rx="0" fill="#64748b"/>
    {/* Ventilation slots */}
    <line x1="20" y1="28" x2="20" y2="52" stroke="#475569" strokeWidth="1" strokeDasharray="2 3"/>
    <line x1="28" y1="28" x2="28" y2="52" stroke="#475569" strokeWidth="1" strokeDasharray="2 3"/>
    <line x1="36" y1="28" x2="36" y2="52" stroke="#475569" strokeWidth="1" strokeDasharray="2 3"/>
    {/* Motor label dot */}
    <circle cx="50" cy="40" r="4" fill="#3b82f6" opacity="0.6"/>
    {/* Wire leads */}
    <line x1="10" y1="32" x2="2" y2="28" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="10" y1="48" x2="2" y2="52" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
  </SVG>
);

const ServoSVG = () => (
  <SVG>
    {/* Servo body */}
    <rect x="18" y="24" width="36" height="32" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Top flange */}
    <rect x="14" y="24" width="44" height="6" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Bottom flange */}
    <rect x="14" y="50" width="44" height="6" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Output shaft circle */}
    <circle cx="40" cy="22" r="5" fill="#475569" stroke="#64748b" strokeWidth="1.5"/>
    {/* Cross horn */}
    <rect x="37" y="10" width="6" height="12" rx="2" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5"/>
    <rect x="32" y="18" width="16" height="4" rx="2" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5"/>
    {/* Horn screw */}
    <circle cx="40" cy="14" r="2" fill="#64748b"/>
    {/* Wire leads */}
    <rect x="30" y="56" width="4" height="10" rx="1" fill="#ef4444"/>
    <rect x="36" y="56" width="4" height="10" rx="1" fill="#ef4444" opacity="0.6"/>
    <rect x="42" y="56" width="4" height="10" rx="1" fill="#000"/>
    {/* Body label */}
    <rect x="22" y="35" width="28" height="10" rx="2" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
  </SVG>
);

const GearSVG = () => (
  <SVG>
    {/* Generate gear teeth using path */}
    {/* 8 teeth around a circle */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const toothAngle = (15 * Math.PI) / 180;
      const outerR = 34;
      const innerR = 27;
      const cx = 40, cy = 40;
      const x1 = cx + innerR * Math.cos(angle - toothAngle);
      const y1 = cy + innerR * Math.sin(angle - toothAngle);
      const x2 = cx + outerR * Math.cos(angle - toothAngle * 0.5);
      const y2 = cy + outerR * Math.sin(angle - toothAngle * 0.5);
      const x3 = cx + outerR * Math.cos(angle + toothAngle * 0.5);
      const y3 = cy + outerR * Math.sin(angle + toothAngle * 0.5);
      const x4 = cx + innerR * Math.cos(angle + toothAngle);
      const y4 = cy + innerR * Math.sin(angle + toothAngle);
      return (
        <polygon
          key={i}
          points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
          fill="#475569"
          stroke="#64748b"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      );
    })}
    {/* Gear body */}
    <circle cx="40" cy="40" r="27" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Inner ring */}
    <circle cx="40" cy="40" r="18" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
    {/* Spoke lines */}
    {[0, 60, 120, 180, 240, 300].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <line
          key={deg}
          x1={40 + 8 * Math.cos(rad)} y1={40 + 8 * Math.sin(rad)}
          x2={40 + 17 * Math.cos(rad)} y2={40 + 17 * Math.sin(rad)}
          stroke="#475569" strokeWidth="1.5"
        />
      );
    })}
    {/* Center bore */}
    <circle cx="40" cy="40" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
  </SVG>
);

const SprocketSVG = () => (
  <SVG>
    {/* 10 rectangular teeth */}
    {Array.from({ length: 10 }).map((_, i) => {
      const angle = (i * 36 * Math.PI) / 180;
      const innerR = 24;
      const outerR = 32;
      const halfWidth = 4;
      const perpAngle = angle + Math.PI / 2;
      const cx = 40, cy = 40;
      const x1 = cx + innerR * Math.cos(angle) - halfWidth * Math.cos(perpAngle);
      const y1 = cy + innerR * Math.sin(angle) - halfWidth * Math.sin(perpAngle);
      const x2 = cx + outerR * Math.cos(angle) - halfWidth * Math.cos(perpAngle);
      const y2 = cy + outerR * Math.sin(angle) - halfWidth * Math.sin(perpAngle);
      const x3 = cx + outerR * Math.cos(angle) + halfWidth * Math.cos(perpAngle);
      const y3 = cy + outerR * Math.sin(angle) + halfWidth * Math.sin(perpAngle);
      const x4 = cx + innerR * Math.cos(angle) + halfWidth * Math.cos(perpAngle);
      const y4 = cy + innerR * Math.sin(angle) + halfWidth * Math.sin(perpAngle);
      return (
        <polygon
          key={i}
          points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
          fill="#475569"
          stroke="#64748b"
          strokeWidth="1"
        />
      );
    })}
    <circle cx="40" cy="40" r="24" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    <circle cx="40" cy="40" r="14" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
    <circle cx="40" cy="40" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Chain link holes */}
    {[0, 72, 144, 216, 288].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return <circle key={deg} cx={40 + 19 * Math.cos(rad)} cy={40 + 19 * Math.sin(rad)} r="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1"/>;
    })}
  </SVG>
);

const TimingPulleySVG = () => (
  <SVG>
    {/* Timing belt teeth — 16 trapezoidal teeth */}
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 22.5 * Math.PI) / 180;
      const toothAngle = (7 * Math.PI) / 180;
      const outerR = 30;
      const innerR = 25;
      const cx = 40, cy = 40;
      const x1 = cx + innerR * Math.cos(angle - toothAngle);
      const y1 = cy + innerR * Math.sin(angle - toothAngle);
      const x2 = cx + outerR * Math.cos(angle - toothAngle * 0.4);
      const y2 = cy + outerR * Math.sin(angle - toothAngle * 0.4);
      const x3 = cx + outerR * Math.cos(angle + toothAngle * 0.4);
      const y3 = cy + outerR * Math.sin(angle + toothAngle * 0.4);
      const x4 = cx + innerR * Math.cos(angle + toothAngle);
      const y4 = cy + innerR * Math.sin(angle + toothAngle);
      return (
        <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
          fill="#64748b" stroke="#94a3b8" strokeWidth="0.5"/>
      );
    })}
    <circle cx="40" cy="40" r="25" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Flanges */}
    <circle cx="40" cy="40" r="28" fill="none" stroke="#94a3b8" strokeWidth="3"/>
    <circle cx="40" cy="40" r="10" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
    <circle cx="40" cy="40" r="5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
  </SVG>
);

const ShaftSVG = () => (
  <SVG viewBox="0 0 80 80">
    {/* Shaft body — hex profile cross-section shown as elongated hex */}
    <rect x="6" y="34" width="68" height="12" rx="0" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5"/>
    {/* Chamfered ends */}
    <polygon points="6,34 2,40 6,46" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round"/>
    <polygon points="74,34 78,40 74,46" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5" strokeLinejoin="round"/>
    {/* Hex flat indicators */}
    <line x1="6" y1="34" x2="74" y2="34" stroke="#cbd5e1" strokeWidth="0.75"/>
    <line x1="6" y1="46" x2="74" y2="46" stroke="#475569" strokeWidth="0.75"/>
    {/* Length dimension ticks */}
    <line x1="4" y1="26" x2="76" y2="26" stroke="#475569" strokeWidth="0.75" strokeDasharray="2 2"/>
    <line x1="4" y1="24" x2="4" y2="28" stroke="#94a3b8" strokeWidth="1"/>
    <line x1="76" y1="24" x2="76" y2="28" stroke="#94a3b8" strokeWidth="1"/>
    {/* Collar groove hint */}
    <line x1="24" y1="34" x2="24" y2="46" stroke="#475569" strokeWidth="1.5"/>
    <line x1="56" y1="34" x2="56" y2="46" stroke="#475569" strokeWidth="1.5"/>
  </SVG>
);

const BearingSVG = () => (
  <SVG>
    {/* Outer race */}
    <circle cx="40" cy="40" r="32" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    <circle cx="40" cy="40" r="26" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Ball bearings */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <circle key={deg}
          cx={40 + 20 * Math.cos(rad)} cy={40 + 20 * Math.sin(rad)}
          r="4" fill="#94a3b8" stroke="#64748b" strokeWidth="1"/>
      );
    })}
    {/* Inner race */}
    <circle cx="40" cy="40" r="14" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Inner bore */}
    <circle cx="40" cy="40" r="8" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Race ring */}
    <circle cx="40" cy="40" r="17" fill="none" stroke="#475569" strokeWidth="0.75" strokeDasharray="2 2"/>
    <circle cx="40" cy="40" r="23" fill="none" stroke="#475569" strokeWidth="0.75" strokeDasharray="2 2"/>
  </SVG>
);

const HubSVG = () => (
  <SVG>
    {/* Hub body */}
    <circle cx="40" cy="40" r="26" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Set screw holes */}
    {[0, 120, 240].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <circle key={deg}
          cx={40 + 20 * Math.cos(rad)} cy={40 + 20 * Math.sin(rad)}
          r="3.5" fill="#1e293b" stroke="#64748b" strokeWidth="1"/>
      );
    })}
    {/* Inner ring */}
    <circle cx="40" cy="40" r="12" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Hex bore */}
    <polygon
      points="40,30 48.7,35 48.7,45 40,50 31.3,45 31.3,35"
      fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Clamping slot */}
    <line x1="40" y1="14" x2="40" y2="26" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round"/>
    {/* Collar depth indication */}
    <circle cx="40" cy="40" r="18" fill="none" stroke="#475569" strokeWidth="0.75" strokeDasharray="3 2"/>
  </SVG>
);

const SpacerSVG = () => (
  <SVG>
    {/* Spacer side view — short hollow cylinder */}
    <rect x="28" y="18" width="24" height="44" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Top ellipse */}
    <ellipse cx="40" cy="18" rx="12" ry="4" fill="#475569" stroke="#64748b" strokeWidth="1.5"/>
    {/* Bottom ellipse */}
    <ellipse cx="40" cy="62" rx="12" ry="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Bore */}
    <ellipse cx="40" cy="18" rx="5" ry="2" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <rect x="35" y="18" width="10" height="44" fill="#0f172a"/>
    <ellipse cx="40" cy="62" rx="5" ry="2" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Height dimension */}
    <line x1="56" y1="18" x2="56" y2="62" stroke="#475569" strokeWidth="0.75" strokeDasharray="2 2"/>
    <line x1="54" y1="18" x2="58" y2="18" stroke="#94a3b8" strokeWidth="1"/>
    <line x1="54" y1="62" x2="58" y2="62" stroke="#94a3b8" strokeWidth="1"/>
  </SVG>
);

const StandoffSVG = () => (
  <SVG>
    {/* Standoff — hexagonal cross section, tall */}
    {/* Hex body */}
    <polygon points="40,10 52,17 52,55 40,62 28,55 28,17"
      fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Top face */}
    <polygon points="40,10 50,15.5 50,17 40,11.5 30,17 30,15.5"
      fill="#475569" stroke="#64748b" strokeWidth="1"/>
    {/* Vertical edges */}
    <line x1="40" y1="10" x2="40" y2="62" stroke="#475569" strokeWidth="0.5"/>
    {/* Female thread bores — top and bottom */}
    <circle cx="40" cy="13" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="40" cy="59" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Thread helix hint */}
    <ellipse cx="40" cy="13" rx="4" ry="1.5" fill="none" stroke="#64748b" strokeWidth="0.75"/>
    <ellipse cx="40" cy="59" rx="4" ry="1.5" fill="none" stroke="#64748b" strokeWidth="0.75"/>
    {/* Flat indicators */}
    <line x1="28" y1="36" x2="52" y2="36" stroke="#475569" strokeWidth="0.75"/>
  </SVG>
);

const ChannelSVG = () => (
  <SVG viewBox="0 0 80 80">
    {/* Channel — C-profile structural extrusion */}
    {/* Web (back wall) */}
    <rect x="14" y="16" width="10" height="48" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Top flange */}
    <rect x="14" y="16" width="42" height="10" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Bottom flange */}
    <rect x="14" y="54" width="42" height="10" rx="1" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Mounting slots on web */}
    <rect x="17" y="26" width="4" height="8" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <rect x="17" y="40" width="4" height="8" rx="2" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Mounting holes on flanges */}
    <circle cx="36" cy="21" r="2.5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="50" cy="21" r="2.5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="36" cy="59" r="2.5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="50" cy="59" r="2.5" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Open face indicator */}
    <line x1="56" y1="26" x2="56" y2="54" stroke="#475569" strokeWidth="1" strokeDasharray="3 2"/>
  </SVG>
);

const BracketSVG = () => (
  <SVG>
    {/* L-shaped bracket */}
    {/* Horizontal plate */}
    <rect x="10" y="44" width="60" height="12" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Vertical plate */}
    <rect x="10" y="16" width="12" height="40" rx="2" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Gusset fillet */}
    <path d="M 22 44 Q 22 38 16 38" fill="none" stroke="#475569" strokeWidth="2"/>
    {/* Mounting holes — horizontal plate */}
    <circle cx="28" cy="50" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="44" cy="50" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="60" cy="50" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Mounting holes — vertical plate */}
    <circle cx="16" cy="24" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="16" cy="36" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Thickness lines */}
    <line x1="10" y1="44" x2="22" y2="44" stroke="#94a3b8" strokeWidth="0.75"/>
  </SVG>
);

const PlateSVG = () => (
  <SVG>
    {/* Flat plate */}
    <rect x="10" y="20" width="60" height="40" rx="3" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Corner mounting holes */}
    <circle cx="22" cy="30" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>
    <circle cx="58" cy="30" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>
    <circle cx="22" cy="50" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>
    <circle cx="58" cy="50" r="4" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>
    {/* Center hole */}
    <circle cx="40" cy="40" r="6" fill="#0f172a" stroke="#475569" strokeWidth="1.5"/>
    {/* Mid-edge holes */}
    <circle cx="40" cy="26" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="40" cy="54" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="14" cy="40" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    <circle cx="66" cy="40" r="3" fill="#0f172a" stroke="#475569" strokeWidth="1"/>
    {/* Thickness shadow */}
    <rect x="10" y="58" width="60" height="3" rx="1" fill="#1e293b" stroke="#64748b" strokeWidth="1"/>
  </SVG>
);

const WheelSVG = () => (
  <SVG>
    {/* Tire/tread */}
    <circle cx="40" cy="40" r="32" fill="#1e293b" stroke="#475569" strokeWidth="1.5"/>
    {/* Tread blocks */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 40 + 26 * Math.cos(angle - 0.18);
      const y1 = 40 + 26 * Math.sin(angle - 0.18);
      const x2 = 40 + 32 * Math.cos(angle - 0.12);
      const y2 = 40 + 32 * Math.sin(angle - 0.12);
      const x3 = 40 + 32 * Math.cos(angle + 0.12);
      const y3 = 40 + 32 * Math.sin(angle + 0.12);
      const x4 = 40 + 26 * Math.cos(angle + 0.18);
      const y4 = 40 + 26 * Math.sin(angle + 0.18);
      return (
        <polygon key={i} points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
          fill="#334155" stroke="#475569" strokeWidth="0.75"/>
      );
    })}
    {/* Wheel hub ring */}
    <circle cx="40" cy="40" r="22" fill="#334155" stroke="#64748b" strokeWidth="1.5"/>
    {/* Spokes */}
    {[0, 60, 120, 180, 240, 300].map((deg) => {
      const rad = (deg * Math.PI) / 180;
      return (
        <line key={deg}
          x1={40 + 8 * Math.cos(rad)} y1={40 + 8 * Math.sin(rad)}
          x2={40 + 21 * Math.cos(rad)} y2={40 + 21 * Math.sin(rad)}
          stroke="#64748b" strokeWidth="2.5" strokeLinecap="round"/>
      );
    })}
    {/* Center hub */}
    <circle cx="40" cy="40" r="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.5"/>
    {/* Hex bore */}
    <polygon points="40,33 46,36.5 46,43.5 40,47 34,43.5 34,36.5"
      fill="#0f172a" stroke="#475569" strokeWidth="1"/>
  </SVG>
);

const FastenerSVG = () => (
  <SVG viewBox="0 0 80 80">
    {/* Hex bolt */}
    {/* Hex head */}
    <polygon points="40,10 51,16.5 51,29.5 40,36 29,29.5 29,16.5"
      fill="#475569" stroke="#64748b" strokeWidth="1.5"/>
    {/* Head top face */}
    <polygon points="40,10 51,16.5 40,23 29,16.5" fill="#64748b"/>
    {/* Shank */}
    <rect x="36" y="36" width="8" height="30" rx="1" fill="#94a3b8" stroke="#64748b" strokeWidth="1.5"/>
    {/* Thread pattern */}
    {[40, 46, 52, 58, 62].map((y) => (
      <line key={y} x1="36" y1={y} x2="44" y2={y + 2} stroke="#64748b" strokeWidth="0.75"/>
    ))}
    {/* Flat indicator on head */}
    <line x1="29" y1="23" x2="51" y2="23" stroke="#94a3b8" strokeWidth="0.75"/>
    {/* Nut (washer) */}
    <ellipse cx="40" cy="66" rx="10" ry="3" fill="#475569" stroke="#64748b" strokeWidth="1"/>
  </SVG>
);

// ── Part catalog ───────────────────────────────────────────────────────────────

export const FTC_PARTS: FtcPart[] = [
  {
    id: 'motor',
    name: 'DC Motor',
    category: 'motion',
    description: 'Converts electrical energy into continuous rotational motion. Controlled by motor power and direction.',
    ftcUse: 'Drives wheels, arms, slides, and turrets. REV HD Hex Motor and AndyMark NeveRest are common FTC motors.',
    svg: <MotorSVG />,
  },
  {
    id: 'servo',
    name: 'Servo',
    category: 'motion',
    description: 'A precision-controlled motor with built-in position feedback. Rotates to a commanded angle.',
    ftcUse: 'Claws, wrist joints, intake flippers, and any mechanism needing precise, repeatable positioning.',
    svg: <ServoSVG />,
  },
  {
    id: 'gear',
    name: 'Gear',
    category: 'transmission',
    description: 'A toothed disc that meshes with another gear to transmit rotational force and change speed or torque.',
    ftcUse: 'Speed reduction, torque multiplication, and reversing rotation direction in drive and arm systems.',
    svg: <GearSVG />,
  },
  {
    id: 'sprocket',
    name: 'Sprocket',
    category: 'transmission',
    description: 'A toothed wheel designed to engage a chain. Transfers power between shafts that are too far apart for gears.',
    ftcUse: 'Chain-driven lifts, long-distance power transfer, and differential drives in FTC robots.',
    svg: <SprocketSVG />,
  },
  {
    id: 'timing-pulley',
    name: 'Timing Pulley',
    category: 'transmission',
    description: 'A toothed pulley that engages a timing belt. Provides positive, slip-free power transfer at a distance.',
    ftcUse: 'Odometry pods, linear slide drives, and intake systems where no slip-and-loss of position is critical.',
    svg: <TimingPulleySVG />,
  },
  {
    id: 'shaft',
    name: 'Shaft',
    category: 'transmission',
    description: 'A precision rod that transfers rotation from the motor to the attached mechanism. Hex profile prevents slipping.',
    ftcUse: 'The central rotating member in every FTC mechanism — connects motors, gears, hubs, and wheels.',
    svg: <ShaftSVG />,
  },
  {
    id: 'bearing',
    name: 'Bearing',
    category: 'hardware',
    description: 'Supports a rotating shaft and allows it to spin with minimal friction by rolling steel balls between two races.',
    ftcUse: 'Every shaft that rotates needs a bearing. Used in wheel axles, arm pivots, and gearbox outputs.',
    svg: <BearingSVG />,
  },
  {
    id: 'hub',
    name: 'Hub',
    category: 'hardware',
    description: 'A collar that clamps onto a shaft to mount gears, wheels, sprockets, or arm links. Uses set screws or a clamp.',
    ftcUse: 'Attaches any rotating load to the shaft. REV UltraHex hubs are designed for REV hex shaft.',
    svg: <HubSVG />,
  },
  {
    id: 'spacer',
    name: 'Spacer',
    category: 'hardware',
    description: 'A short hollow cylinder that sets the axial distance between components on a shaft or between plates.',
    ftcUse: 'Prevents gears and sprockets from walking axially on shafts. Sets bearing preload and plate separation.',
    svg: <SpacerSVG />,
  },
  {
    id: 'standoff',
    name: 'Standoff',
    category: 'structural',
    description: 'A threaded, hexagonal spacer that connects two plates at a fixed distance. Male or female threaded ends.',
    ftcUse: 'Building electronics mounts, creating multi-layer control system panels, and connecting parallel structural plates.',
    svg: <StandoffSVG />,
  },
  {
    id: 'channel',
    name: 'Channel',
    category: 'structural',
    description: 'A C-shaped structural extrusion with a web and two flanges. Strong in bending along its long axis.',
    ftcUse: 'Robot chassis rails, arm booms, and frame members. REV extrusion and goBILDA channel are common.',
    svg: <ChannelSVG />,
  },
  {
    id: 'bracket',
    name: 'Bracket',
    category: 'structural',
    description: 'An L-shaped or custom plate that connects two components at an angle. Often has pre-drilled mounting holes.',
    ftcUse: 'Mounting motors to chassis, connecting arm links, and creating rigid 90° joints in the frame.',
    svg: <BracketSVG />,
  },
  {
    id: 'plate',
    name: 'Plate',
    category: 'structural',
    description: 'A flat rectangular structural component with a grid of mounting holes. Used as a base or interface surface.',
    ftcUse: 'Electronics mounting, custom joint interfaces, and structural members where a flat surface is needed.',
    svg: <PlateSVG />,
  },
  {
    id: 'wheel',
    name: 'Wheel',
    category: 'motion',
    description: 'A circular component that contacts the ground (or a surface) and converts shaft rotation into linear motion.',
    ftcUse: 'Drivetrain wheels, intake rollers, and odometry pods. Mecanum and omni wheels are most common in FTC.',
    svg: <WheelSVG />,
  },
  {
    id: 'fastener',
    name: 'Fastener',
    category: 'hardware',
    description: 'Bolts, screws, and nuts that join components together. M3 and M4 are standard sizes in FTC.',
    ftcUse: 'Every joint in the robot. Always thread-lock fasteners on rotating assemblies to prevent vibration loosening.',
    svg: <FastenerSVG />,
  },
];

// ── Category colors ────────────────────────────────────────────────────────────

const CATEGORY_COLORS: Record<FtcPart['category'], string> = {
  motion:       'border-blue-400/30 bg-blue-400/5 text-blue-400',
  transmission: 'border-amber-400/30 bg-amber-400/5 text-amber-400',
  structural:   'border-emerald-400/30 bg-emerald-400/5 text-emerald-400',
  hardware:     'border-sky-400/30 bg-sky-400/5 text-sky-400',
};

const CATEGORY_LABELS: Record<FtcPart['category'], string> = {
  motion:       'Motion',
  transmission: 'Transmission',
  structural:   'Structural',
  hardware:     'Hardware',
};

// ── FtcPartCard ────────────────────────────────────────────────────────────────

interface FtcPartCardProps {
  part:          FtcPart;
  /** If true, name is initially hidden until the card is clicked */
  quiz?:         boolean;
  /** Optional highlight border color override (Tailwind border class) */
  highlighted?:  boolean;
  className?:    string;
}

export function FtcPartCard({ part, quiz = false, highlighted = false, className }: FtcPartCardProps) {
  const [revealed, setRevealed] = useState(!quiz);

  return (
    <div
      className={cn(
        'rounded-lg border bg-card flex flex-col overflow-hidden transition-all duration-200',
        highlighted ? 'border-sky-400/50 shadow-[0_0_12px_rgba(56,189,248,0.15)]' : 'border-border/40',
        quiz && !revealed ? 'cursor-pointer hover:border-sky-400/40 hover:bg-sky-400/5' : '',
        className,
      )}
      onClick={quiz && !revealed ? () => setRevealed(true) : undefined}
      role={quiz && !revealed ? 'button' : undefined}
      tabIndex={quiz && !revealed ? 0 : undefined}
      onKeyDown={quiz && !revealed ? (e) => e.key === 'Enter' && setRevealed(true) : undefined}
    >
      {/* SVG illustration area */}
      <div className="relative bg-slate-900/60 flex items-center justify-center p-3" style={{ height: 96 }}>
        <div style={{ width: 80, height: 80 }}>
          {part.svg}
        </div>
        {quiz && !revealed && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-[2px]">
            <span className="font-mono text-[10px] text-sky-400/70 uppercase tracking-widest">
              Click to reveal
            </span>
          </div>
        )}
      </div>

      {/* Info area */}
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          {revealed ? (
            <>
              <span className="font-mono text-sm font-bold text-foreground">{part.name}</span>
              <span className={cn(
                'inline-flex items-center rounded-sm border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest',
                CATEGORY_COLORS[part.category],
              )}>
                {CATEGORY_LABELS[part.category]}
              </span>
            </>
          ) : (
            <span className="font-mono text-sm font-bold text-muted-foreground/40">???</span>
          )}
        </div>

        {revealed && (
          <>
            <p className="text-[11px] text-muted-foreground leading-snug">{part.description}</p>
            <p className="text-[10px] text-sky-400/70 leading-snug font-mono border-t border-border/20 pt-1 mt-auto">
              ⚡ {part.ftcUse}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// ── FtcPartsGrid ──────────────────────────────────────────────────────────────

interface FtcPartsGridProps {
  /** Subset of part IDs to display. Omit to show all 15. */
  partIds?:  string[];
  quiz?:     boolean;
  columns?:  2 | 3 | 4 | 5;
  className?: string;
}

export function FtcPartsGrid({ partIds, quiz = false, columns = 3, className }: FtcPartsGridProps) {
  const parts = partIds
    ? FTC_PARTS.filter((p) => partIds.includes(p.id))
    : FTC_PARTS;

  const colClass = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  }[columns];

  return (
    <div className={cn('grid gap-3', colClass, className)}>
      {parts.map((part) => (
        <FtcPartCard key={part.id} part={part} quiz={quiz} />
      ))}
    </div>
  );
}
