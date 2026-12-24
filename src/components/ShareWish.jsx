
import { useState } from "react";
import {
  Copy,
  Check,
  MessageCircle,
  Download,
  Share2,
} from "lucide-react";
import { toPng } from "html-to-image";

function ShareWish({ wish, cardRef }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!wish) return null;

  const createWishLink = () => {
    const encodedWish = btoa(
      encodeURIComponent(JSON.stringify(wish))
    );

    return `${window.location.origin}${window.location.pathname}#wish=${encodedWish}`;
  };

  const handleDownload = async () => {
    if (!cardRef?.current) return;

    try {
      setDownloading(true);

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = "wishly-birthday-card.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Image download failed:", error);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(createWishLink());
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const handleWhatsApp = () => {
    const message = `🎂 A little birthday magic from Wishly!

Create your own beautiful birthday surprise.

${window.location.origin}`;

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
        Save your beautiful birthday card or share Wishly
        with your loved ones.
      </p>

      <div className="share-buttons">
        <button
          className="copy-btn"
          onClick={handleDownload}
          disabled={downloading}
        >
          <Download size={18} />
          {downloading ? "Downloading..." : "Download Card"}
        </button>

        <button
          className="whatsapp-btn"
          onClick={handleWhatsApp}
        >
          <MessageCircle size={18} />
          Share Wishly on WhatsApp
        </button>

        <button
          className="link-copy"
          onClick={handleCopy}
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? "Link Copied!" : "Copy App Link"}
        </button>
      </div>
    </section>
  );
}

export default ShareWish;
