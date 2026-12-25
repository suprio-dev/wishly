const COLORS = ["#f72585", "#9b5de5", "#4cc9f0", "#f9c74f", "#06d6a0"];
const color = (i) => COLORS[i % COLORS.length];

// Act 1: cannons from both bottom corners
const cannon = Array.from({ length: 60 }, (_, i) => {
  const dir = i % 2 ? 1 : -1;
  return {
    side: dir === 1 ? "left" : "right",
    x: dir * (6 + ((i * 13) % 44)),
    y: -(40 + ((i * 17) % 50)),
    delay: (i % 8) * 0.03,
  };
});

// Act 2: fireworks, kept near the top and sides
const fireworks = [
  { left: "18%", top: "22%", delay: 0.8 },
  { left: "82%", top: "18%", delay: 1.4 },
  { left: "50%", top: "12%", delay: 2.0 },
];

// Act 3: balloons rising along the edges
const balloons = [3, 11, 83, 91];
const confetti = Array.from({ length: 30 }, (_, i) => i);

export default function Celebration() {
  return (
    <div className="bday" aria-hidden="true">
      <style>{css}</style>

      {cannon.map((p, i) => (
        <span
          key={`c${i}`}
          className="bday-cannon"
          style={{
            [p.side]: 0,
            background: color(i),
            animationDelay: `${p.delay}s`,
            "--x": `${p.x}vw`,
            "--y": `${p.y}vh`,
          }}
        />
      ))}

      {fireworks.map((f, n) => (
        <div key={`f${n}`} style={{ position: "absolute", left: f.left, top: f.top }}>
          {Array.from({ length: 24 }, (_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const r = i % 2 ? 120 : 75;
            return (
              <span
                key={i}
                className="bday-spark"
                style={{
                  color: color(n + (i % 2)),
                  animationDelay: `${f.delay}s`,
                  "--x": `${Math.cos(angle) * r}px`,
                  "--y": `${Math.sin(angle) * r}px`,
                }}
              />
            );
          })}
        </div>
      ))}

      {confetti.map((i) => (
        <span
          key={`r${i}`}
          className="bday-confetti"
          style={{
            left: `${(i * 37) % 100}%`,
            background: color(i),
            animationDelay: `${1.5 + (i % 10) * 0.2}s`,
          }}
        />
      ))}

      {balloons.map((left, i) => (
        <span
          key={left}
          className="bday-balloon"
          style={{ left: `${left}%`, animationDelay: `${1 + i * 0.3}s` }}
        >
          🎈
        </span>
      ))}
    </div>
  );
}

const css = `
.bday { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 9999; }
.bday span { position: absolute; }
.bday-cannon {
  bottom: 0; width: 9px; height: 15px; border-radius: 2px; opacity: 0;
  animation: bday-shoot 2.8s ease-out infinite;
}
.bday-spark {
  width: 7px; height: 7px; border-radius: 50%; opacity: 0;
  background: currentColor; box-shadow: 0 0 10px 2px currentColor;
  animation: bday-boom 1.5s ease-out infinite;
}
.bday-confetti {
  top: -20px; width: 8px; height: 13px; border-radius: 2px;
  animation: bday-fall 3.5s ease-in infinite both;
}
.bday-balloon { top: 100%; font-size: 48px; animation: bday-rise 5s ease-in infinite both; }
@keyframes bday-shoot {
  0% { opacity: 1; transform: translate(0, 0); }
  45% { opacity: 1; transform: translate(var(--x), var(--y)) rotate(540deg); }
  100% { opacity: 0; transform: translate(calc(var(--x) * 1.3), calc(var(--y) + 40vh)) rotate(1080deg); }
}
@keyframes bday-boom {
  0% { opacity: 1; transform: translate(0, 0) scale(1.4); }
  70% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), calc(var(--y) + 35px)) scale(.2); }
}
@keyframes bday-fall { to { transform: translateY(110vh) rotate(540deg); } }
@keyframes bday-rise { to { transform: translateY(calc(-100vh - 100px)); } }
@media (prefers-reduced-motion: reduce) { .bday { display: none; } }
`;