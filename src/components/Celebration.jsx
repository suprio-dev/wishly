import { useEffect, useState } from "react";

const COLORS = ["#f72585", "#9b5de5", "#4cc9f0", "#f9c74f", "#06d6a0"];
const SHAPES = ["🎈", "✦", "♥", "●", "▮"];
const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// ---------- opening blast (plays once) ----------
const makeCannon = () =>
  Array.from({ length: 110 }, (_, i) => {
    const dir = i % 2 ? 1 : -1;
    return {
      side: dir === 1 ? "left" : "right",
      x: dir * rand(5, 65),
      y: -rand(35, 95),
      w: rand(7, 12),
      delay: rand(0, 0.25),
      color: pick(COLORS),
    };
  });

const makeFireworks = () =>
  [[50, 35], [18, 25], [82, 25], [32, 14], [68, 14]].map(([left, top], n) => ({
    left,
    top,
    delay: 0.3 + n * 0.3,
    color: COLORS[n],
    sparks: Array.from({ length: 36 }, (_, i) => {
      const angle = (i / 36) * Math.PI * 2;
      const radius = (i % 2 ? 190 : 120) * rand(0.85, 1.15);
      return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
    }),
  }));

function Blast() {
  const [cannon] = useState(makeCannon);
  const [fireworks] = useState(makeFireworks);

  return (
    <>
      <div className="bday-flash" />
      {cannon.map((p, i) => (
        <span
          key={i}
          className="bday-cannon"
          style={{
            [p.side]: 0,
            width: p.w,
            height: p.w * 1.6,
            background: p.color,
            animationDelay: `${p.delay}s`,
            "--x": `${p.x}vw`,
            "--y": `${p.y}vh`,
          }}
        />
      ))}
      {fireworks.map((f) => (
        <div key={f.color} style={{ position: "absolute", left: `${f.left}%`, top: `${f.top}%` }}>
          {f.sparks.map((s, i) => (
            <span
              key={i}
              className="bday-spark"
              style={{ color: f.color, animationDelay: `${f.delay}s`, "--x": `${s.x}px`, "--y": `${s.y}px` }}
            />
          ))}
        </div>
      ))}
    </>
  );
}

// ---------- continuous floating ----------
const newLook = () => ({
  left: Math.random() < 0.5 ? rand(0, 22) : rand(76, 96),
  color: pick(COLORS),
  shape: pick(SHAPES),
  size: rand(16, 34),
});

function Floater() {
  const [look, setLook] = useState(newLook);
  const [timing] = useState(() => ({
    animationDuration: `${rand(5, 8)}s`,
    animationDelay: `${rand(1.2, 6)}s`,
  }));

  return (
    <span
      className="bday-floater"
      onAnimationIteration={() => setLook(newLook())}
      style={{ ...timing, left: `${look.left}%`, color: look.color, fontSize: look.size }}
    >
      {look.shape}
    </span>
  );
}

export default function Celebration() {
  const [blast, setBlast] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setBlast(false), 3800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bday" aria-hidden="true">
      <style>{css}</style>
      {blast && <Blast />}
      {Array.from({ length: 34 }, (_, i) => (
        <Floater key={i} />
      ))}
    </div>
  );
}

const css = `
.bday { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 9999; }
.bday-floater { position: absolute; top: 100%; opacity: 0; animation: bday-drift linear infinite; }
.bday-cannon, .bday-spark { position: absolute; opacity: 0; }
.bday-cannon { bottom: 0; border-radius: 2px; animation: bday-shoot 3s cubic-bezier(.15, .7, .4, 1); }
.bday-spark {
  width: 9px; height: 9px; border-radius: 50%; background: currentColor;
  box-shadow: 0 0 14px 4px currentColor; animation: bday-boom 1.6s cubic-bezier(.1, .7, .3, 1);
}
.bday-flash {
  position: absolute; inset: 0; opacity: 0;
  background: radial-gradient(circle at 50% 40%, #fff9, #f9c74f44 35%, transparent 70%);
  animation: bday-flash .9s ease-out;
}
@keyframes bday-flash { 0% { opacity: 0; } 25% { opacity: .8; } 100% { opacity: 0; } }
@keyframes bday-shoot {
  0% { opacity: 1; transform: translate(0, 0); }
  40% { opacity: 1; transform: translate(var(--x), var(--y)) rotate(720deg); }
  100% { opacity: 0; transform: translate(calc(var(--x) * 1.2), calc(var(--y) + 55vh)) rotate(1440deg); }
}
@keyframes bday-boom {
  0% { opacity: 1; transform: translate(0, 0) scale(1.8); }
  65% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), calc(var(--y) + 60px)) scale(.2); }
}
@keyframes bday-drift {
  0% { opacity: 0; transform: translate(0, 0) rotate(-12deg); }
  10% { opacity: .85; }
  50% { transform: translate(28px, -55vh) rotate(14deg); }
  85% { opacity: .7; }
  100% { opacity: 0; transform: translate(-10px, -110vh) rotate(-12deg); }
}
@media (prefers-reduced-motion: reduce) { .bday { display: none; } }
`;