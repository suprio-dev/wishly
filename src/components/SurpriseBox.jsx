import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
const COLORS = ["#ffd166", "#ff4d8d", "#8be9fd", "#b388ff"];
const stars = Array.from({ length: 36 }, (_, i) => i);
const balloons = [6, 17, 80, 90];

export default function SurpriseBox({ onOpen }) {
  const [open, setOpen] = useState(false);
  const timer = useRef();
  const navigate = useNavigate();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    if (open) return;
    setOpen(true);
    timer.current = setTimeout(() => {
      if (onOpen) onOpen();
      else navigate("/create");
      setOpen(false);
    }, 1000);
  };

  return (
    <div className="sb-page">
      <style>{css}</style>

      <div aria-hidden="true">
        {stars.map((i) => (
          <span
            key={i}
            className="sb-star"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 9) * 0.3}s`,
            }}
          />
        ))}
        {balloons.map((left, i) => (
          <span
            key={left}
            className="sb-balloon"
            style={{ left: `${left}%`, animationDelay: `${i * -2.5}s` }}
          >
            🎈
          </span>
        ))}
      </div>

      <button
        type="button"
        className={`sb ${open ? "sb-open" : ""}`}
        onClick={handleClick}
      >
        <span className="sb-gift" aria-hidden="true">
          <span className="sb-light" />
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className="sb-pop"
              style={{
                background: COLORS[i % 4],
                "--x": `${(i - 7.5) * 20}px`,
                "--y": `${-110 - (i % 4) * 35}px`,
              }}
            />
          ))}
          <span className="sb-lid">
            <span className="sb-bow">🎀</span>
          </span>
          <span className="sb-body" />
        </span>
        <span className="sb-text">Create birthday surprise</span>
      </button>
    </div>
  );
}

const css = `
.sb-page {
  position: relative; overflow: hidden; min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  background:
    radial-gradient(circle at 50% 55%, #ff4d8d55, transparent 40%),
    radial-gradient(circle at 10% 10%, #7b2ff788, transparent 45%),
    radial-gradient(circle at 90% 90%, #00b4d866, transparent 45%),
    #160b33;
  font-family: system-ui, sans-serif;
}
.sb-star {
  position: absolute; width: 4px; height: 4px; border-radius: 50%; background: #fff;
  box-shadow: 0 0 8px 2px #fff8; animation: sb-twinkle 2.4s ease-in-out infinite;
}
.sb-balloon { position: absolute; top: 100%; font-size: 52px; animation: sb-rise 10s linear infinite; }
.sb {
  position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 28px;
  padding: 24px; border: 0; background: none; cursor: pointer; font: inherit;
}
.sb-gift { position: relative; display: block; width: 240px; height: 230px; animation: sb-float 2.4s ease-in-out infinite; }
.sb-lid, .sb-body, .sb-light, .sb-pop, .sb-bow { position: absolute; display: block; }
.sb-body, .sb-lid {
  background:
    linear-gradient(90deg, transparent 42%, #ffd166 42% 58%, transparent 58%),
    linear-gradient(135deg, #ff6fa5, #d6156c 55%, #8e0f5a);
}
.sb-body { left: 20px; bottom: 0; width: 200px; height: 160px; border-radius: 6px 6px 20px 20px; box-shadow: 0 24px 50px #ff4d8d66; }
.sb-lid {
  left: 8px; top: 42px; width: 224px; height: 42px; border-radius: 10px; z-index: 2;
  box-shadow: 0 8px 12px #0005; transition: transform .7s cubic-bezier(.3, 1.6, .5, 1);
}
.sb-bow { left: 0; right: 0; top: -46px; font-size: 58px; text-align: center; }
.sb-light {
  left: 40px; top: 20px; width: 160px; height: 90px; border-radius: 50%;
  background: #fff3b0; filter: blur(28px); opacity: 0; transition: opacity .5s;
}
.sb-pop { left: 116px; top: 80px; width: 9px; height: 14px; border-radius: 2px; opacity: 0; }
.sb-text {
  padding: 14px 28px; border-radius: 999px; color: #2a0b3f; font-size: 20px; font-weight: 800;
  background: linear-gradient(90deg, #ffd166, #ffef9f, #ffd166);
  box-shadow: 0 0 28px #ffd16688;
}
.sb:hover .sb-lid { transform: translateY(-10px) rotate(-3deg); }
.sb:hover .sb-light { opacity: .7; }
.sb:focus-visible { outline: 3px solid #8be9fd; border-radius: 24px; }
.sb-open .sb-gift { animation: none; }
.sb-open .sb-lid, .sb-open:hover .sb-lid { transform: translate(60px, -90px) rotate(32deg); }
.sb-open .sb-light { opacity: 1; }
.sb-open .sb-pop { animation: sb-pop .9s ease-out forwards; }
@keyframes sb-float { 50% { transform: translateY(-14px); } }
@keyframes sb-twinkle { 0%, 100% { opacity: .15; } 50% { opacity: 1; } }
@keyframes sb-rise { to { transform: translateY(calc(-100vh - 120px)); } }
@keyframes sb-pop { 0% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(540deg); } }
@media (prefers-reduced-motion: reduce) {
  .sb-gift, .sb-star { animation: none; }
  .sb-balloon, .sb-pop { display: none; }
}
`;
