/** Guirlande lumineuse qui clignote sous le menu. */
const COULEURS = ["#e11d2e", "#facc15", "#16a34a", "#f97316", "#38bdf8"];

export default function Guirlande() {
  return (
    <div aria-hidden="true" className="guirlande pointer-events-none absolute left-0 right-0 top-full h-5 overflow-hidden">
      <svg className="absolute inset-x-0 top-0 w-full h-3" preserveAspectRatio="none" viewBox="0 0 100 6">
        <path d="M0 1 Q 2.5 5 5 1 T 10 1 T 15 1 T 20 1 T 25 1 T 30 1 T 35 1 T 40 1 T 45 1 T 50 1 T 55 1 T 60 1 T 65 1 T 70 1 T 75 1 T 80 1 T 85 1 T 90 1 T 95 1 T 100 1" fill="none" stroke="#14532d" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className="ampoule"
            style={{ backgroundColor: COULEURS[i % COULEURS.length], color: COULEURS[i % COULEURS.length], animationDelay: `${(i % 4) * 0.4}s` }}
          />
        ))}
      </div>
    </div>
  );
}
