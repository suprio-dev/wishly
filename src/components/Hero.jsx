
import { ArrowDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-pill">
          <Sparkles size={13} />
          A LITTLE MAGIC, MADE BY YOU
        </div>

        <h1>
          Make their day
          <br />
          feel <span>like magic.</span>
        </h1>

        <p className="hero-description">
          The best wishes aren't bought. They're made
          with a little thought, a little creativity,
          and a whole lot of heart.
        </p>

        <a className="hero-link" href="#create">
          Create your birthday wish
          <span className="hero-link-icon">
            <ArrowDown size={16} />
          </span>
        </a>

        <div className="hero-footnote">
          <span className="tiny-heart">♥</span>
          Made for the people who make life special.
        </div>
      </div>

      <div className="hero-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />

        <span className="art-star star-one">✦</span>
        <span className="art-star star-two">✧</span>
        <span className="art-star star-three">✦</span>

        <div className="balloon balloon-left">
          <span />
        </div>

        <div className="balloon balloon-right">
          <span />
        </div>

        <div className="cake-glow" />
        <div className="cake-plate" />

        <div className="cake">
          <div className="cake-top" />

          <div className="cake-body">
            <span className="icing-drip drip-one" />
            <span className="icing-drip drip-two" />
            <span className="icing-drip drip-three" />

            <span className="cake-decoration deco-one">✦</span>
            <span className="cake-decoration deco-two">♡</span>
            <span className="cake-decoration deco-three">✧</span>
          </div>

          <div className="cake-bottom" />

          <div className="candle candle-one"><i /></div>
          <div className="candle candle-two"><i /></div>
          <div className="candle candle-three"><i /></div>
        </div>

        <div className="art-caption">
          <span>✧</span> made with love <span>✧</span>
        </div>

        <div className="floating-note note-one">
          it's your day!
        </div>

        <div className="floating-note note-two">♡</div>
      </div>

      <div className="hero-scroll">
        <span />
        SCROLL TO CREATE
      </div>
    </section>
  );
}
