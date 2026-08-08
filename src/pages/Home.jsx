import { useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { profile, skillGroups, experience, featuredWork, projects, education, extras, socialLinks } from "../data";
import SiteFrame from "../components/SiteFrame";
import Reveal from "../components/Reveal";
import Typewriter from "../components/Typewriter";
import Counter from "../components/Counter";
import Marquee from "../components/Marquee";
import Spotlight from "../components/Spotlight";
import TiltCard from "../components/TiltCard";
import SocialIcon from "../components/SocialIcon";

const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const ROLE_WORDS = [
  "React interfaces.",
  "member portals.",
  "admin dashboards.",
  "booking systems.",
  "pixel-perfect UI.",
];

const STATS = [
  { value: 4.5, suffix: "+", label: "Years experience", precision: 1 },
  { value: 20, suffix: "+", label: "Sites shipped", precision: 0 },
  { value: 12, suffix: "+", label: "Tools & frameworks", precision: 0 },
];

function Hero() {
  const containerRef = useRef(null);

  const heroTechIcons = [
    {
      className: "hero__float--react",
      src: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
      alt: "React logo",
    },
    {
      className: "hero__float--ts",
      src: "https://mui.com/static/logo.png",
      alt: "Material UI logo",
    },
    {
      className: "hero__float--css",
      src: "https://upload.wikimedia.org/wikipedia/commons/6/62/CSS3_logo.svg",
      alt: "CSS3 logo",
    },
    {
      className: "hero__float--vite",
      src: "https://vitejs.dev/logo.svg",
      alt: "Vite logo",
    },
  ];

  return (
    <section id="top" className="hero" ref={containerRef}>
      <Spotlight containerRef={containerRef} />
      <div className="hero__blob hero__blob--a" />
      <div className="hero__blob hero__blob--b" />
      {heroTechIcons.map((item) => (
        <div key={item.className} className={`hero__float ${item.className}`}>
          <img src={item.src} alt={item.alt} className="hero__float-icon" />
        </div>
      ))}
      <div className="wrap">
        <div className="hero__grid">
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="hero__content">
            <motion.div className="availability-badge" variants={heroItem}>
              <span className="availability-badge__dot" />
              Available for new opportunities
            </motion.div>

            <motion.p className="eyebrow" variants={heroItem}>
              &lt;FrontendDeveloper /&gt;
            </motion.p>

            <motion.h1 className="hero__name" variants={heroItem}>
              {profile.name}
            </motion.h1>

            <motion.div className="hero__media" variants={heroItem}>
              <div className="hero__portrait-frame">
                <img className="hero__portrait" src="/profile-portrait.jpg" alt="Portrait of Simar Bhamra" />
              </div>
            </motion.div>

            <motion.p className="hero__role" variants={heroItem}>
              I build <Typewriter words={ROLE_WORDS} />
            </motion.p>

            <motion.p className="hero__summary" variants={heroItem}>
              {profile.summary}
            </motion.p>

            <motion.div className="hero__actions" variants={heroItem}>
              <a className="btn btn--primary" href="#work">
                See the work
              </a>
              {/* <Link className="btn btn--ghost" to="/contact">
                Get in touch
              </Link> */}
              <div className="hero__social" aria-label="Social links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    className="hero__social-link"
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <SocialIcon name={link.icon} />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div className="hero__stats" variants={heroItem}>
              {STATS.map((s) => (
                <div className="hero__stat" key={s.label}>
                  <span className="hero__stat-num">
                    <Counter value={s.value} suffix={s.suffix} precision={s.precision} />
                  </span>
                  <span className="hero__stat-label">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StackMarquee() {
  return (
    <div className="stack-marquee">
      <Marquee />
    </div>
  );
}

function Skills() {
  const skillIcons = {
    Core: "◎",
    React: "⚛",
    Styling: "✦",
    Practice: "⚙",
  };

  return (
    <section id="skills">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">04</span> stack
          </p>
          <h2 className="section-title">What I build with</h2>
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.08}>
              <div className="skill-card">
                <div className="skill-card__top">
                  <span className="skill-card__icon" aria-hidden="true">
                    {skillIcons[group.label]}
                  </span>
                  <h3 className="skill-card__label">{group.label}</h3>
                </div>
                <ul className="skill-card__list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="featured">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">01</span> featured case study
          </p>
          <h2 className="section-title">{featuredWork.name}</h2>
          <p className="featured__tagline">
            {featuredWork.tagline} -{" "}
            <a href={featuredWork.url} target="_blank" rel="noopener noreferrer" className="link">
              {featuredWork.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </p>
          <p className="featured__desc">{featuredWork.description}</p>
        </Reveal>

        <div className="featured__parts">
          {featuredWork.parts.map((part, i) => (
            <Reveal key={part.name} delay={i * 0.1}>
              <div className="featured__part">
                <TiltCard>
                  <SiteFrame name={part.name} url={part.url} variant={part.variant} accent={part.accent} />
                </TiltCard>
                <h3 className="featured__part-name">{part.name}</h3>
                <p className="featured__part-desc">{part.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectGrid() {
  return (
    <section id="work">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">02</span> shipped sites
          </p>
          <h2 className="section-title">More live projects</h2>
          <p className="section-sub">
            A selection of live projects I have designed and built using React, TSX, and standard HTML, with a focus on responsive layouts, thoughtful user experiences, and reliable performance across devices.
          </p>
        </Reveal>
        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.07}>
              <article className="project-card">
                <TiltCard>
                  <SiteFrame name={p.name} url={p.url} variant={p.variant} accent={p.accent} image={p.image} />
                </TiltCard>
                <div className="project-card__body">
                  <h3>{p.name}</h3>
                  <p>{p.tagline}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">03</span> experience
          </p>
          <h2 className="section-title">Where I've worked</h2>
        </Reveal>
        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.org} delay={i * 0.08}>
              <div className="timeline__item">
                <div className="timeline__rail">
                  <span className="timeline__dot" />
                </div>
                <div className="timeline__content">
                  <div className="timeline__head">
                    <h3>{job.role}</h3>
                    <span className="timeline__period">{job.period}</span>
                  </div>
                  <p className="timeline__org">{job.org}</p>
                  <ul>
                    {job.points.map((pt, j) => (
                      <li key={j}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EducationExtras() {
  return (
    <section id="education">
      <Reveal>
        <div className="wrap edu-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__num">05</span> education
            </p>
            <h3 className="edu-title">{education.degree}</h3>
            <p className="edu-sub">
              {education.school} · {education.period}
            </p>
          </div>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__num">06</span> additional
            </p>
            <p className="edu-sub">
              <strong>Languages -</strong> {extras.languages.join(", ")}
            </p>
            <p className="edu-sub">
              <strong>Certifications -</strong> {extras.certifications.join(", ")}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact-cta" className="contact-cta">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow__num">07</span> get in touch
          </p>
          <h2 className="section-title">Let's build something.</h2>
          <p className="contact__sub">
            Open to frontend and React roles. Send a message and I'll reply the same day.
          </p>
          <div className="contact__row">
            <a className="btn btn--primary" href="Simar-Bhamra-Resume.pdf" download>
              Download Résumé (PDF)
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <StackMarquee />
      <FeaturedWork />
      <ProjectGrid />
      <Experience />
      <Skills />
      <EducationExtras />
      <ContactCTA />
    </>
  );
}
