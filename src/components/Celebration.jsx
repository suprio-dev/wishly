
const confettiPieces = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 12) * 0.12}s`,
  duration: `${3 + (i % 5) * 0.5}s`,
  color: ["#f9c74f", "#f72585", "#9b5de5", "#4cc9f0", "#ffffff"][
    i % 5
  ],
  rotation: `${i * 47}deg`,
}));

const balloons = [
  { emoji: "🎈", left: "8%", delay: "0s" },
  { emoji: "🎈", left: "25%", delay: "1s" },
  { emoji: "🎈", left: "72%", delay: "0.5s" },
  { emoji: "🎈", left: "90%", delay: "1.5s" },
];

export default function Celebration() {
  return (
    <div className="celebration-overlay" aria-hidden="true">
      <div className="confetti-container">
        {confettiPieces.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              backgroundColor: piece.color,
              transform: `rotate(${piece.rotation})`,
            }}
          />
        ))}
      </div>

      <div className="balloon-container">
        {balloons.map((balloon, i) => (
          <span
            key={i}
            className="floating-balloon"
            style={{
              left: balloon.left,
              animationDelay: balloon.delay,
            }}
          >
            {balloon.emoji}
          </span>
        ))}
      </div>

      <div className="celebration-message">
        <span>🎉</span> It's celebration time! <span>✨</span>
      </div>
    </div>
  );
}
