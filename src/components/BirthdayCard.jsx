
import { Sparkles } from "lucide-react";
import Celebration from "./Celebration";

export default function BirthdayCard({ wish,cardRef }) {
  const recipient = wish?.recipient || "Someone special";

  const sender = wish?.sender || "Your favourite human";

  const message =
    wish?.message ||
    "Wishing you a day as wonderful, bright, and one-of-a-kind as you are.";

  return (
    <article ref={cardRef} className={`birthday-card ${wish?.style || "midnight"}`}>
        <Celebration />
      <div className="card-grain" />

      <div className="card-topline">
        <span>✦ A DAY TO CELEBRATE ✦</span>
        <Sparkles size={15} />
      </div>

      <div className="card-confetti confetti-a">✦</div>
      <div className="card-confetti confetti-b">✧</div>
      <div className="card-confetti confetti-c">·</div>
      <div className="card-confetti confetti-d">✦</div>

      <div className="card-content">
        <div className="card-cake-icon">🎂</div>

        <p className="card-small-title">
          TODAY IS ALL ABOUT YOU
        </p>

        <h2>
          Happy
          <br />
          <em>Birthday,</em>
        </h2>

        <div className="recipient-name">
          {recipient}<span>!</span>
        </div>

        <div className="card-divider">
          <i />
          <span>✧</span>
          <i />
        </div>

        <p className="card-message">{message}</p>

        <div className="card-signoff">
          With love, <strong>{sender}</strong>
        </div>
      </div>

      <div className="card-bottomline">
        <span>MAKE A WISH</span>
        <span>✧ ✧ ✧</span>
      </div>
    </article>
  );
}
