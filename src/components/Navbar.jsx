
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar page-wrap">
      <a className="brand" href="#">
        <span className="brand-mark">
          <Sparkles size={19} />
        </span>
        <span>
          wishly<span className="brand-period">.</span>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#create">Create a wish</a>
        <a href="#about">The little details</a>
      </nav>

      <a className="nav-cta" href="#create">
        Make a wish <span>↗</span>
      </a>
    </header>
  );
}
