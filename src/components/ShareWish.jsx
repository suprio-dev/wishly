
import { useState } from "react";
import {
  Copy,
  Check,
  MessageCircle,
  Share2,
  ExternalLink
} from "lucide-react";

function ShareWish({ wish }) {
  const [copied, setCopied] = useState(false);
  const [shareLink, setShareLink] = useState("");

  if (!wish) return null;

  const createWishLink = () => {
    const encodedWish = btoa(
      encodeURIComponent(JSON.stringify(wish))
    );

    return `${window.location.origin}${window.location.pathname}#wish=${encodedWish}`;
  };

  const handleCopy = async () => {
    const link = createWishLink();
    setShareLink(link);

    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const handleWhatsApp = () => {
    const link = createWishLink();
    setShareLink(link);

    const message = `🎂 A Special Birthday Surprise!\n\n${wish.message}\n\nWith love, ${wish.sender}\n\nOpen your birthday card:\n${link}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="share-section">

      <div className="share-icon">
        <Share2 size={24} />
      </div>

      <h2>Spread the Birthday Magic ✨</h2>

      <p>
        Your birthday surprise is ready!
        Share this special moment with someone you love.
      </p>

      <div className="share-buttons">

        <button
          className="copy-btn"
          onClick={handleCopy}
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? "Link Copied!" : "Copy Wish Link"}
        </button>

        <button
          className="whatsapp-btn"
          onClick={handleWhatsApp}
        >
          <MessageCircle size={18} />
          Share on WhatsApp
        </button>

      </div>

      {shareLink && (
        <div className="generated-link">

          <div className="link-heading">
            <Check size={16} />
            <span>Your birthday link is ready!</span>
          </div>

          <a
            href={shareLink}
            target="_blank"
            rel="noopener noreferrer"
            className="wish-link"
            title={shareLink}
          >
            <span>{shareLink}</span>
            <ExternalLink size={16} />
          </a>

          <button
            className="link-copy"
            onClick={handleCopy}
          >
            <Copy size={14} />
            Copy link
          </button>

        </div>
      )}

    </section>
  );
}

export default ShareWish;
