
const confettiPieces = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 15) * 0.1}s`,
  duration: `${3.5 + (i % 6) * 0.5}s`,
  color: ["#f9c74f", "#f72585", "#9b5de5", "#4cc9f0", "#ffffff"][i % 5],
  size: 5 + (i % 5) * 2,
  rotation: i * 47,
}));

const balloons = [
  { left: "7%", delay: "0s", duration: "8s", emoji: "🎈" },
  { left: "22%", delay: "1.2s", duration: "9s", emoji: "🎈" },
  { left: "76%", delay: "0.5s", duration: "8.5s", emoji: "🎈" },
  { left: "91%", delay: "1.8s", duration: "9.5s", emoji: "🎈" },
];

const sparkles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 53) % 100}%`,
  top: `${(i * 29) % 100}%`,
  delay: `${(i % 8) * 0.25}s`,
}));

export default function Celebration() {
  return (
    <div className="celebration-overlay" aria-hidden="true">
      {/* Falling confetti */}
      <div className="confetti-container">
        {confettiPieces.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={{
              left: piece.left,
              width: `${piece.size}px`,
              height: `${piece.size * 1.6}px`,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              "--rotation": `${piece.rotation}deg`,
            }}
          />
        ))}
      </div>

      {/* Floating balloons */}
      <div className="balloon-container">
        {balloons.map((balloon, i) => (
          <span
            key={i}
            className="floating-balloon"
            style={{
              left: balloon.left,
              animationDelay: balloon.delay,
              animationDuration: balloon.duration,
            }}
          >
            {balloon.emoji}
          </span>
        ))}
      </div>

      {/* Glowing sparkles */}
      <div className="sparkle-container">
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="celebration-sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          >
            ✦
          </span>
        ))}
      </div>
    </div>
  );
}
