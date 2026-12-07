import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export const IconGamepad = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 12h4M8 10v4" />
    <circle cx="15.5" cy="11" r="0.6" fill="currentColor" />
    <circle cx="18" cy="13" r="0.6" fill="currentColor" />
    <path d="M17.3 5H6.7a4.7 4.7 0 0 0-4.6 5.6l.9 4.6a2.8 2.8 0 0 0 4.9 1L9.7 14h4.6l1.8 2.2a2.8 2.8 0 0 0 4.9-1l.9-4.6A4.7 4.7 0 0 0 17.3 5Z" />
  </svg>
);

export const IconSwords = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 4l9.5 9.5M4 4h4M4 4v4M20 4l-9.5 9.5M20 4h-4M20 4v4" />
    <path d="M7.5 16.5 5 19a2.1 2.1 0 0 1-3-3l2.5-2.5M16.5 16.5 19 19a2.1 2.1 0 0 0 3-3l-2.5-2.5" />
  </svg>
);

export const IconScroll = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6" />
    <path d="M6 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2 2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z" />
    <path d="M11 9h6M11 13h6M11 17h4" />
  </svg>
);

export const IconArmor = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z" />
    <path d="M12 8v6M9.5 11h5" />
  </svg>
);

export const IconFlag = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 21V4" />
    <path d="M5 5c4-2.4 7 2 11-.4v9c-4 2.4-7-2-11 .4" />
  </svg>
);

export const IconUsers = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M3.5 20a5.5 5.5 0 0 1 11 0M14 15.5a4.5 4.5 0 0 1 6.5 4" />
  </svg>
);

export const IconSearch = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.2-3.2" />
  </svg>
);

export const IconStar = (p: P) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <path d="M12 2.8 14.8 8.6l6.4.9-4.6 4.5 1.1 6.4L12 17.3l-5.7 3.1 1.1-6.4L2.8 9.5l6.4-.9L12 2.8Z" />
  </svg>
);

export const IconBook = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 0 4 5.5v14Z" />
    <path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5" />
    <path d="M8 7h8" />
  </svg>
);

export const IconArrowLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconChevron = (p: P) => (
  <svg {...base(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const IconShield = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3 5 6v5c0 4.6 3 8.3 7 10 4-1.7 7-5.4 7-10V6l-7-3Z" />
  </svg>
);

export const IconHorse = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 20v-3.5C5 12 7 9.5 10.5 8.5L16 6.8l-2.5-2.3a1.4 1.4 0 0 1 2-2L20 4.5V9c0 4.5-3 7-7 7.5" />
    <path d="M17 9.5c-2 .5-3.5 1.6-4 4M5 20h4M13.5 20V16" />
  </svg>
);

export const IconSword2 = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20 15.5 8.5M13 5l6 6M17 3l4 4-2.5 2.5a1.5 1.5 0 0 1-2.1 0l-2.4-2.4a1.5 1.5 0 0 1 0-2.1L17 3Z" />
    <path d="m7 15-3 3M5 13l6 6" />
  </svg>
);

export const IconGem = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 4h10l4 5-9 11L3 9l4-5Z" />
    <path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5" />
  </svg>
);

export const IconClock = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const IconDownload = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 19.5h14" />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
