import { Link, useLocation } from "react-router-dom";
import { profile } from "../data";

const SECTION_LINKS = [
  { hash: "#work", label: "Work" },
  { hash: "#experience", label: "Experience" },
  { hash: "#skills", label: "Skills" },
];

export default function Nav() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Link to="/" className="nav__mark">
          SB<span className="nav__mark-dot">.</span>
        </Link>
        <nav className="nav__links">
          {SECTION_LINKS.map((l) =>
            isHome ? (
              <a key={l.hash} href={l.hash}>
                {l.label}
              </a>
            ) : (
              <Link key={l.hash} to={`/${l.hash}`}>
                {l.label}
              </Link>
            )
          )}
          {/* <Link to="/contact" className={location.pathname === "/contact" ? "is-active" : ""}>
            Contact
          </Link> */}
        </nav>
        <div className="nav__right">
          <a className="nav__cta" href="Simar-Bhamra-Resume.pdf" download>
            Résumé (PDF)
          </a>
          {/* <Link className="nav__cta" to="/contact">
            Get in touch
          </Link> */}
        </div>
      </div>
    </header>
  );
}
