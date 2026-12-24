
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <a className="footer-brand" href="#">
        wishly<span>.</span>
      </a>

      <p>Little wishes. Big feelings.</p>

      <div className="footer-made">
        Made with <Heart size={13} fill="currentColor" />
        and a little magic.
      </div>

      <span className="footer-year">© 2026 WISHLY</span>
    </footer>
  );
}
