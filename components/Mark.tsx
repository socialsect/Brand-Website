/** The Nexora mark: a square split on the diagonal. */
export default function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <polygon points="0,0 20,0 0,20" fill="currentColor" />
      <polygon points="24,4 24,24 4,24" fill="currentColor" />
    </svg>
  );
}
