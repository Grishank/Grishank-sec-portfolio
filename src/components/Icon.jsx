const paths = {
  os: <><rect x="2" y="4" width="20" height="14" rx="2" /><path d="M8 22h8M12 18v4" /></>,
  net: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
      <path d="M12 7.5v5m0 0l-5.5 4M12 12.5l5.5 4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2l8 3.5V11c0 5.2-3.4 8.9-8 10-4.6-1.1-8-4.8-8-10V5.5z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  code: <path d="M9 18l-6-6 6-6M15 6l6 6-6 6" />,
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M12 12L18 6" />
    </>
  ),
  alert: <path d="M12 9v4m0 4h.01M10.3 3.9L2.4 18a1.8 1.8 0 001.5 2.7h16.2a1.8 1.8 0 001.5-2.7L13.7 3.9a1.8 1.8 0 00-3.4 0z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  file: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6" /></>,
  cert: <><circle cx="12" cy="8" r="6" /><path d="M9 14L6 22l6-3 6 3-3-8" /></>,
  external: <><path d="M14 3h7v7" /><path d="M10 14L21 3" /><path d="M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5" /></>,
  download: <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" />,
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
  linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  mail: <><path d="M4 4h16v16H4z" /><path d="M4 6l8 7 8-7" /></>,
  play: <path d="M5 3l16 9-16 9V3z" />,
  server: <><rect x="2" y="3" width="20" height="7" rx="1" /><rect x="2" y="14" width="20" height="7" rx="1" /><path d="M6 6.5h.01M6 17.5h.01" /></>,
  bot: <><rect x="4" y="8" width="16" height="12" rx="2" /><circle cx="9" cy="14" r="1" /><circle cx="15" cy="14" r="1" /><path d="M12 8V4M9 4h6" /></>,
  award: <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4.5L6 21l1.5-7.5L2 9h7z" />,
  repo: <><path d="M4 4h16v12H4z" /><path d="M8 20h8M12 16v4" /></>,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  arrowUpRight: <path d="M7 17L17 7M7 7h10v10" />,
  terminal: <><path d="M4 4h16v16H4z" /><path d="M8 9l3 3-3 3M13 15h3" /></>,
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
};

export default function Icon({ name, className = "w-5 h-5", strokeWidth = 2 }) {
  const path = paths[name];
  if (!path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {path}
    </svg>
  );
}
