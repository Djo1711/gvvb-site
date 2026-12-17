/**
 * Flocons de neige qui tombent sur tout le site (CSS pur, aucun JavaScript).
 * Positions générées de façon déterministe pour un rendu identique serveur / navigateur.
 * Désactivé si l'utilisateur préfère réduire les animations (voir globals.css).
 */
const FLOCONS = Array.from({ length: 36 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    size: `${(0.5 + r(2) * 0.9).toFixed(2)}rem`,
    duration: `${(9 + r(3) * 12).toFixed(1)}s`,
    delay: `-${(r(4) * 20).toFixed(1)}s`,
    opacity: (0.35 + r(5) * 0.5).toFixed(2),
    drift: `${Math.round(-40 + r(6) * 80)}px`,
  };
});

export default function Neige() {
  return (
    <div aria-hidden="true" className="neige pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {FLOCONS.map((f, i) => (
        <span
          key={i}
          className="flocon"
          style={
            {
              left: f.left,
              fontSize: f.size,
              opacity: f.opacity,
              animationDuration: f.duration,
              animationDelay: f.delay,
              "--drift": f.drift,
            } as React.CSSProperties
          }
        >
          {"\u2744\uFE0E"}
        </span>
      ))}
    </div>
  );
}
