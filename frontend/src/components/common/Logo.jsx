/** The PolyglotMesh mark: a hexagonal mesh with three language nodes around a core. */
export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="PolyglotMesh logo">
      <path
        d="M32 10 L51 21 L51 43 L32 54 L13 43 L13 21 Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M32 10 L32 32 M51 43 L32 32 M13 43 L32 32" stroke="var(--accent)" strokeWidth="2" opacity="0.55" />
      <circle cx="32" cy="10" r="5" fill="var(--python)" />
      <circle cx="51" cy="43" r="5" fill="var(--js)" />
      <circle cx="13" cy="43" r="5" fill="var(--java)" />
      <circle cx="32" cy="32" r="5.5" fill="var(--accent)" />
    </svg>
  );
}
