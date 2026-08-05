import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "../data";

const SECTION_LINKS = [
  { id: "featured", hash: "#featured", label: "Work", num: "01" },
  { id: "experience", hash: "#experience", label: "Experience", num: "02" },
  { id: "skills", hash: "#skills", label: "Skills", num: "03" },
];

export default function Nav() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (!isHome) return;
    const ids = SECTION_LINKS.map((l) => l.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Link to="/" className="nav__mark">
          SB<span className="nav__mark-dot">.</span>
        </Link>
        <nav className="nav__links">
          {SECTION_LINKS.map((l) =>
            isHome ? (
              <a key={l.hash} href={l.hash} className={activeId === l.id ? "is-active" : ""}>
                <span className="nav__num">{l.num}</span>
                {l.label}
              </a>
            ) : (
              <Link key={l.hash} to={`/${l.hash}`}>
                <span className="nav__num">{l.num}</span>
                {l.label}
              </Link>
            )
          )}
          {/* <Link to="/contact" className={location.pathname === "/contact" ? "is-active" : ""}>
            <span className="nav__num">04</span>
            Contact
          </Link> */}
        </nav>
        <div className="nav__right">
          {/* <a className="nav__cta" href="Simar-Bhamra-Resume.pdf" download>
            Résumé (PDF)
          </a> */}
          <a className="btn btn--ghost" href="Simar-Bhamra-Resume.pdf" download> <svg width="14" height="14" viewBox="0 0 14 14" fill="none"> <path d="M7 1v8m0 0L4 6m3 3l3-3M2 11.5v.5a1 1 0 001 1h8a1 1 0 001-1v-.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /> </svg> Download résumé </a>
          {/* <Link className="nav__cta" to="/contact">
            Get in touch
          </Link> */}
        </div>
      </div>
    </header>
  );
}
