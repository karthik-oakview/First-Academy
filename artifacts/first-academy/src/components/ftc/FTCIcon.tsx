/**
 * FTCIcon — renders a single FTC illustration SVG from the public asset library.
 *
 * Icons are served from /assets/ftc/ as static files.
 * The icon map is the single source of truth for all valid icon names.
 * No SVG is duplicated or redrawn — every image loads directly from the file.
 *
 * @example
 * <FTCIcon name="servo"       size={48} />
 * <FTCIcon name="mecanum-wheel" size={64} className="opacity-80" />
 */

import { cn } from '@/lib/utils';

// ── Icon registry ─────────────────────────────────────────────────────────────
// All 44 SVG filenames present in public/assets/ftc/.
// Update this map whenever icons are added or removed.

const BASE = `${import.meta.env.BASE_URL}assets/ftc/`;

export const FTC_ICON_MAP = {
  'arm':             `${BASE}arm.svg`,
  'assembly':        `${BASE}assembly.svg`,
  'battery':         `${BASE}battery.svg`,
  'bearing':         `${BASE}bearing.svg`,
  'bevel-gear':      `${BASE}bevel-gear.svg`,
  'bolt':            `${BASE}bolt.svg`,
  'bracket':         `${BASE}bracket.svg`,
  'chamfer':         `${BASE}chamfer.svg`,
  'channel':         `${BASE}channel.svg`,
  'claw':            `${BASE}claw.svg`,
  'color-sensor':    `${BASE}color-sensor.svg`,
  'constraint':      `${BASE}constraint.svg`,
  'controller':      `${BASE}controller.svg`,
  'dc-motor':        `${BASE}dc-motor.svg`,
  'dimension':       `${BASE}dimension.svg`,
  'distance-sensor': `${BASE}distance-sensor.svg`,
  'drivetrain':      `${BASE}drivetrain.svg`,
  'encoder':         `${BASE}encoder.svg`,
  'extrude':         `${BASE}extrude.svg`,
  'fillet':          `${BASE}fillet.svg`,
  'gear':            `${BASE}gear.svg`,
  'hex-shaft':       `${BASE}hex-shaft.svg`,
  'hub':             `${BASE}hub.svg`,
  'imu':             `${BASE}imu.svg`,
  'intake':          `${BASE}intake.svg`,
  'linear-slide':    `${BASE}linear-slide.svg`,
  'mecanum-wheel':   `${BASE}mecanum-wheel.svg`,
  'nut':             `${BASE}nut.svg`,
  'omni-wheel':      `${BASE}omni-wheel.svg`,
  'plate':           `${BASE}plate.svg`,
  'pulley':          `${BASE}pulley.svg`,
  'servo':           `${BASE}servo.svg`,
  'shaft':           `${BASE}shaft.svg`,
  'sketch':          `${BASE}sketch.svg`,
  'spacer':          `${BASE}spacer.svg`,
  'sprocket':        `${BASE}sprocket.svg`,
  'spur-gear':       `${BASE}spur-gear.svg`,
  'standoff':        `${BASE}standoff.svg`,
  'timing-belt':     `${BASE}timing-belt.svg`,
  'touch-sensor':    `${BASE}touch-sensor.svg`,
  'washer':          `${BASE}washer.svg`,
  'wheel':           `${BASE}wheel.svg`,
  'wire':            `${BASE}wire.svg`,
} as const;

export type FTCIconName = keyof typeof FTC_ICON_MAP;

// ── Component ─────────────────────────────────────────────────────────────────

interface FTCIconProps {
  /** Icon filename key (without extension). Must be a key in FTC_ICON_MAP. */
  name: FTCIconName;
  /** Pixel dimensions applied to both width and height. Default: 48. */
  size?: number;
  /** Additional Tailwind or custom classes. */
  className?: string;
}

export function FTCIcon({ name, size = 48, className }: FTCIconProps) {
  return (
    <img
      src={FTC_ICON_MAP[name]}
      alt={name.replace(/-/g, ' ')}
      width={size}
      height={size}
      className={cn('shrink-0', className)}
      draggable={false}
    />
  );
}
