import { Gift, Heart, MessageCircle, UserRound } from "lucide-react";
import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";

export default function WishForm({ getFormData }) {
  const [form, setForm] = useState({
    recipient: "",
    sender: "",
    message: "",
    style: "midnight",
  });

  const inputRef = useRef(null);

  function handleInput(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleMoodChange(mood) {
    setForm((prev) => ({
      ...prev,
      style: mood,
    }));
  }

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  getFormData(form);
  return (
    <form
      className="wish-form"
      onSubmit={(e) => {
        e.preventDefault();
        setForm({
          recipient: "Someone special",
          sender: "Your favourite human",
          message:
            "Hope your day is filled with big laughs, tiny surprises, and all the good things you deserve.",
          style: "midnight",
        });
      }}
    >
      <div className="form-row">
        <label className="field-label" htmlFor="recipient">
          WHO'S THE STAR TODAY?
        </label>

        <div className="input-wrap">
          <UserRound size={17} />

          <input
            id="recipient"
            ref={inputRef}
            onChange={handleInput}
            name="recipient"
            type="text"
            placeholder="Their name..."
          />
        </div>
      </div>

      <div className="form-row">
        <label className="field-label" htmlFor="sender">
          A WISH FROM
        </label>

        <div className="input-wrap">
          <Heart size={17} />

          <input
            id="sender"
            name="sender"
            type="text"
            onChange={handleInput}
            placeholder="Your name..."
          />
        </div>
      </div>

      <div className="form-row">
        <label className="field-label" htmlFor="message">
          ADD A PERSONAL TOUCH
        </label>

        <div className="input-wrap textarea-wrap">
          <MessageCircle size={100} />

          <textarea
            id="message"
            name="message"
            rows="3"
            onChange={handleInput}
            placeholder="Write something lovely..."
          />
        </div>

        <span className="field-hint">
          The more personal, the more unforgettable.
        </span>
      </div>

      <div className="form-row">
        <span className="field-label">PICK A MOOD</span>

        <div className="theme-options">
          <button
            type="button"
            className={`theme-option ${
              form.style === "midnight" ? "selected" : ""
            }`}
            onClick={() => handleMoodChange("midnight")}
          >
            <span className="theme-swatch swatch-midnight" />
            Midnight glow
            {form.style === "midnight" && (
              <span className="option-check">✓</span>
            )}
          </button>

          <button
            type="button"
            className={`theme-option ${
              form.style === "rose" ? "selected" : ""
            }`}
            onClick={() => handleMoodChange("rose")}
          >
            <span className="theme-swatch swatch-rose" />
            Rosy dreams
            {form.style === "rose" && <span className="option-check">✓</span>}
          </button>

          <button
            type="button"
            className={`theme-option ${
              form.style === "gold" ? "selected" : ""
            }`}
            onClick={() => handleMoodChange("gold")}
          >
            <span className="theme-swatch swatch-gold" />
            Golden hour
            {form.style === "gold" && <span className="option-check">✓</span>}
          </button>
        </div>
      </div>

      <button className="generate-button" type="submit">
        <Gift size={18} />
        Make Another Wish
        <span>✦</span>
      </button>
    </form>
  );
}
