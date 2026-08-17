const DEFAULT_ITEMS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript ES6+",
  "Redux",
  "Tailwind CSS",
  "SCSS",
  "CSS3",
  "Bootstrap",
  "Material UI",
  "HTML5",
  "Responsiveness",
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST APIs",
  "Git",
  "Vercel",
  "Jira",
];

const SKILL_LOGOS = {
  "React.js": "react",
  "Next.js": "nextdotjs",
  TypeScript: "typescript",
  "JavaScript ES6+": "javascript",
  Redux: "redux",
  "Tailwind CSS": "tailwindcss",
  SCSS: "sass",
  CSS3: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  Bootstrap: "bootstrap",
  "Material UI": "mui",
  HTML5: "html5",
  "Responsiveness": "responsive",
  "Node.js": "node.js",
  "Express.js": "express",
  MongoDB: "mongodb",
  "REST APIs": "json",
  Git: "git",
  Vercel: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
  Jira: "jira",
};

function ResponsiveLogo() {
  return (
    <svg className="marquee__item-logo marquee__item-logo--responsive" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="5" y="9" width="29" height="21" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M12 36h15M19.5 30v6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <rect x="34" y="17" width="9" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export default function Marquee({ items = DEFAULT_ITEMS }) {
  return (
    <section className="marquee" aria-labelledby="skills-marquee-title">
      <div className="marquee__heading">
        <span className="eyebrow">What I work with</span>
        <h2 id="skills-marquee-title">My skills</h2>
      </div>
      <div className="marquee__field" aria-label="Frontend skills">
        {items.map((item, i) => (
          <span className={`marquee__item marquee__item--${i + 1}`} key={`${item}-${i}`}>
            {item === "Responsiveness" ? (
              <ResponsiveLogo />
            ) : (
              <img
                className="marquee__item-logo"
                src={(SKILL_LOGOS[item] || "code").startsWith("http")
                  ? SKILL_LOGOS[item]
                  : `https://cdn.simpleicons.org/${SKILL_LOGOS[item] || "code"}`}
                alt=""
              />
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
