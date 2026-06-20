/**
 * Emblème couronne de laurier + « C » — repris de la couverture.
 * Tracé en lignes fines (currentColor) pour rester épuré et net à toute taille.
 */
export default function Laurel({
  size = 84,
  className = "",
  letter = "C",
}: {
  size?: number;
  className?: string;
  letter?: string;
}) {
  // Une demi-branche de laurier (côté gauche), dupliquée en miroir pour la droite.
  const leaves = [
    { cx: 26, cy: 70, rx: 5.5, ry: 2.6, rot: -55 },
    { cx: 22, cy: 58, rx: 6, ry: 2.8, rot: -42 },
    { cx: 19, cy: 46, rx: 6, ry: 2.8, rot: -28 },
    { cx: 18, cy: 34, rx: 5.6, ry: 2.6, rot: -14 },
    { cx: 19, cy: 23, rx: 5, ry: 2.4, rot: -2 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="1" className="text-bone/70">
        {/* Branche gauche */}
        <path d="M30 84 C 18 70, 14 48, 22 22" strokeWidth="1" />
        {leaves.map((l, i) => (
          <ellipse
            key={`l${i}`}
            cx={l.cx}
            cy={l.cy}
            rx={l.rx}
            ry={l.ry}
            transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          />
        ))}
        {/* Branche droite (miroir) */}
        <g transform="translate(100 0) scale(-1 1)">
          <path d="M30 84 C 18 70, 14 48, 22 22" strokeWidth="1" />
          {leaves.map((l, i) => (
            <ellipse
              key={`r${i}`}
              cx={l.cx}
              cy={l.cy}
              rx={l.rx}
              ry={l.ry}
              transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
            />
          ))}
        </g>
      </g>
      <text
        x="50"
        y="58"
        textAnchor="middle"
        className="fill-bone-pure font-display"
        style={{ fontSize: "30px", fontWeight: 500 }}
      >
        {letter}
      </text>
    </svg>
  );
}
