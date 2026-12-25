import { useRef, useState } from "react";
import { Music2 } from "lucide-react";
import ShareWish from "./components/ShareWish";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WishForm from "./components/WishForm";
import BirthdayCard from "./components/BirthdayCard";
import Footer from "./components/Footer";

const sampleWish = {
  recipient: "Someone special",
  sender: "Your favourite human",
  message:
    "Hope your day is filled with big laughs, tiny surprises, and all the good things you deserve.",
  style: "midnight",
};

export default function App() {
  const [musicOn, setMusicOn] = useState(false);
  const musicRef = useRef(null);
const cardRef=useRef(null);
  // Sample preview data.
  // Replace with your own state and form logic.
  const [wish,setWish] = useState(sampleWish);

  function getFormData(data){
setWish(data);
  }

  const formObj={
    getFormData
  }

  const handleMusicToggle = async () => {
    const audio = musicRef.current;

    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
      return;
    }

    try {
      await audio.play();
      setMusicOn(true);
    } catch (error) {
      setMusicOn(false);

      alert("Add birthday-music.mp3 inside public/audio/");
    }
  };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <Navbar />

      <div className="page-wrap">
        <Hero />

        <section className="studio-grid" id="create">
          <div className="form-column">
            <div className="section-kicker">
              <span className="kicker-line" />
              THE WISH STUDIO
            </div>

            <h2 className="section-title">
              Make it <span>personal.</span>
            </h2>

            <p className="section-copy">
              A little note, a lot of love. Fill in the details and make
              someone's day.
            </p>

            <WishForm {...formObj}/>

            <div className="privacy-note">
              <span className="privacy-dot" />
              Your wish is yours. Nothing is saved or shared automatically.
            </div>
          </div>

          <div className="preview-column">
            <div className="preview-heading">
              <div>
                <div className="section-kicker">
                  <span className="kicker-line" />
                  LIVE PREVIEW
                </div>

                <h3>Your little masterpiece</h3>
              </div>

              <span className="live-pill">
                <span />
                PREVIEW
              </span>
            </div>

            <BirthdayCard wish={wish} cardRef={cardRef}/>
            <ShareWish wish={sampleWish} cardRef={cardRef}/>
            <div className="preview-hint">
              <span className="hint-sparkle">✦</span>
              Your greeting will come to life right here.
            </div>
          </div>
        </section>

        <section className="bottom-banner">
          <div className="banner-sparkle">✦</div>

          <div>
            <p className="banner-eyebrow">A SMALL REMINDER</p>

            <h3>
              Some moments deserve
              <em> more than a message.</em>
            </h3>
          </div>

          <span className="banner-star">✧</span>
        </section>

        <Footer />
      </div>

      {/* Background birthday music */}
      <audio
        ref={musicRef}
        src="/audio/birthday-music.mp3"
        loop
        preload="none"
      />

      <button
        className={`music-toggle ${musicOn ? "is-playing" : ""}`}
        onClick={handleMusicToggle}
        aria-label={musicOn ? "Turn music off" : "Turn music on"}
      >
        <span className="music-icon">
          <Music2 size={17} />
        </span>

        <span className="music-label">
          {musicOn ? "Music on" : "Add a little music"}
        </span>

        <span className="music-equalizer">
          <i />
          <i />
          <i />
        </span>
      </button>
    </main>
  );
}
