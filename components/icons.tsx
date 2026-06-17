import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* ---------- آیکون‌های محصول ---------- */

// روغن موتور
export function MotorOilIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.5 3h5a.8.8 0 0 1 .8.8V6H8.7V3.8A.8.8 0 0 1 9.5 3Z" />
      <path d="M8 6h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" />
      <rect x="8.2" y="10.5" width="7.6" height="6.5" rx="1" />
      <path d="M10 13.3h4M10 15.3h2.5" />
    </svg>
  );
}

// روغن ترمز
export function BrakeFluidIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 5h8l-.6 3H8.6L8 5Z" />
      <path d="M7.6 8h8.8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7.6a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z" />
      <circle cx="12" cy="15" r="2.6" />
      <path d="M12 12.4v5.2M9.4 15h5.2" />
    </svg>
  );
}

// آب رادیات / خنک‌کننده
export function CoolantIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 5v14M12 5v14M16 5v14" />
      <path d="M4 9h16M4 15h16" />
    </svg>
  );
}

// ضدیخ
export function AntifreezeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2.5v19" />
      <path d="M3.8 7.2 20.2 16.8M20.2 7.2 3.8 16.8" />
      <path d="M12 5.6 9.6 4M12 5.6l2.4-1.6M12 18.4 9.6 20M12 18.4l2.4 1.6" />
      <path d="m6 9 .3 2.8L3.7 13M18 9l-.3 2.8 2.6 1.2M6 15l.3-2.8M18 15l-.3-2.8" />
    </svg>
  );
}

// فیلتر روغن
export function OilFilterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 3.5h8a1 1 0 0 1 1 1V6H7V4.5a1 1 0 0 1 1-1Z" />
      <path d="M7 6h10v13a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19V6Z" />
      <path d="M7 10h10M7 14h10" />
    </svg>
  );
}

// فیلتر هوا
export function AirFilterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="6" width="17" height="12" rx="2" />
      <path d="M6 6v12M6 6l2 3-2 3 2 3M10 6v12M10 6l2 3-2 3 2 3M14 6v12M14 6l2 3-2 3 2 3M18 6v12" />
    </svg>
  );
}

// واسکازین / روغن دنده
export function GearOilIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3" />
    </svg>
  );
}

// مایع شیشه‌شوی
export function WasherFluidIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 14 6 7a2 2 0 0 1 1.9-1.4h8.2A2 2 0 0 1 18 7l2 7" />
      <path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4Z" />
      <path d="M9 9.5l-.8 2M12 9.5l-.8 2M15 9.5l-.8 2" />
    </svg>
  );
}

// گریس
export function GreaseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 4h7l3 3v2H7V4Z" />
      <path d="M9 9h6v10a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 19V9Z" />
      <path d="M14 4V2.5h2.5" />
    </svg>
  );
}

// روغن هیدرولیک
export function HydraulicIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.5 3h5a.8.8 0 0 1 .8.8V6H8.7V3.8A.8.8 0 0 1 9.5 3Z" />
      <path d="M8 6h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Z" />
      <path d="M12 10v8M9.5 12.5 12 10l2.5 2.5M9.5 15.5 12 18l2.5-2.5" />
    </svg>
  );
}

// مکمل و افزودنی
export function AdditiveIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10 3h4v2.5l1.5 2.5v11a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-11L10 5.5V3Z" />
      <path d="M12 12v5M9.5 14.5h5" />
    </svg>
  );
}

const productIcons: Record<string, (p: IconProps) => React.JSX.Element> = {
  "motor-oil": MotorOilIcon,
  "brake-fluid": BrakeFluidIcon,
  coolant: CoolantIcon,
  antifreeze: AntifreezeIcon,
  "oil-filter": OilFilterIcon,
  "air-filter": AirFilterIcon,
  "gear-oil": GearOilIcon,
  washer: WasherFluidIcon,
  grease: GreaseIcon,
  hydraulic: HydraulicIcon,
  additive: AdditiveIcon,
};

export function ProductIcon({
  name,
  ...props
}: { name: string } & IconProps) {
  const Cmp = productIcons[name] ?? MotorOilIcon;
  return <Cmp {...props} />;
}

/* ---------- نشان برند ---------- */

export function BrentMark(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2.5c3.6 4 6.5 7.2 6.5 11A6.5 6.5 0 0 1 12 20a6.5 6.5 0 0 1-6.5-6.5c0-3.8 2.9-7 6.5-11Z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M12 2.5c3.6 4 6.5 7.2 6.5 11A6.5 6.5 0 0 1 12 20a6.5 6.5 0 0 1-6.5-6.5c0-3.8 2.9-7 6.5-11Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- آیکون‌های شبکه اجتماعی ---------- */

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M21 4.5 3.5 11l5 1.8 1.8 5.7 2.7-3.2L18 19l3-14.5Z" />
      <path d="m8.5 12.8 8-5.3-5.7 6.2" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l1.3-3.8A7.5 7.5 0 1 1 8 19l-4 1Z" />
      <path d="M9 9c0 3 2 5 5 5 .7 0 1.2-1 .8-1.6l-1.3-.8-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-.8-1.3C9.9 6.8 9 7.3 9 8v1Z" />
    </svg>
  );
}
