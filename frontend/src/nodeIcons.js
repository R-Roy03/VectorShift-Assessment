// nodeIcons.js
// Clean SVG line icons for each node type

const s = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const NodeIcons = {
  customInput: (
    <svg {...s}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 8h10M7 12h10M7 16h6" />
    </svg>
  ),
  llm: (
    <svg {...s}>
      <path d="M9.5 2a6.5 6.5 0 0 1 5 10.65V14h-10v-1.35A6.5 6.5 0 0 1 9.5 2z" transform="translate(2.5 1)" />
      <path d="M8 19h8M9 22h6M10 15v4M14 15v4" />
    </svg>
  ),
  customOutput: (
    <svg {...s}>
      <path d="M14 3h7v7" />
      <path d="M21 3L10 14" />
      <path d="M17 14v7H3V7h7" />
    </svg>
  ),
  text: (
    <svg {...s}>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M8 7h8M8 11h8M8 15h5" />
    </svg>
  ),
  math: (
    <svg {...s}>
      <path d="M18 4H6l6 8-6 8h12" />
    </svg>
  ),
  conditional: (
    <svg {...s}>
      <path d="M12 3l9 9-9 9-9-9 9-9z" />
    </svg>
  ),
  api: (
    <svg {...s}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3.5c2.5 2.5 4 5.5 4 8.5s-1.5 6-4 8.5c-2.5-2.5-4-5.5-4-8.5s1.5-6 4-8.5z" />
    </svg>
  ),
  merge: (
    <svg {...s}>
      <path d="M6 3v5c0 4 6 4 6 8v5" />
      <path d="M18 3v5c0 4-6 4-6 8" />
    </svg>
  ),
  note: (
    <svg {...s}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  ),
};
