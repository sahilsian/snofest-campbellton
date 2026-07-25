const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  size: 0.7 + ((i * 7) % 10) / 10,
  duration: 8 + ((i * 5) % 9),
  delay: -((i * 3) % 12),
}));

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: f.left,
            fontSize: `${f.size}rem`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
