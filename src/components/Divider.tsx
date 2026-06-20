/**
 * Filet fin à losange central — motif repris de la couverture.
 * Sert de séparateur sobre entre les blocs (vocabulaire visuel stoïcien).
 */
export default function Divider({
  width = "w-28",
  className = "",
}: {
  width?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center ${width} ${className}`}
    >
      <span className="h-px flex-1 bg-bone/25" />
      <svg width="9" height="9" viewBox="0 0 9 9" className="mx-3 shrink-0">
        <rect
          x="4.5"
          y="0.5"
          width="5.66"
          height="5.66"
          transform="rotate(45 4.5 0.5)"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          className="text-bone/60"
        />
      </svg>
      <span className="h-px flex-1 bg-bone/25" />
    </div>
  );
}
