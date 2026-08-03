const DEFAULT_ITEMS = [
  "React.js",
  "TypeScript",
  "JavaScript ES6+",
  "Redux",
  "Tailwind CSS",
  "SCSS",
  "CSS3",
  "Bootstrap",
  "Material UI",
  "HTML5",
  "Responsive / Mobile-first",
  "Git",
  "Vercel",
  "Git",
];

export default function Marquee({ items = DEFAULT_ITEMS }) {
  const loop = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee__track">
        {loop.map((item, i) => (
          <span className="marquee__item" key={i}>
            {item}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
