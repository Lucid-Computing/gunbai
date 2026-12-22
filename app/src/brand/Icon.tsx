const PATHS = {
  check: 'M4 13L10 19L20 6',
  cross: 'M6 6L18 18M18 6L6 18',
  back: 'M14 5L7 12L14 19',
  download: 'M12 4V15M7 11L12 16L17 11M5 20H19',
};

export function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
