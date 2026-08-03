import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { profile, skillGroups, experience, featuredWork, projects, education, extras } from "../data";
import SiteFrame from "../components/SiteFrame";
import Reveal from "../components/Reveal";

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

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <motion.div variants={heroContainer} initial="hidden" animate="show">
          <motion.p className="eyebrow" variants={heroItem}>
            &lt;FrontendDeveloper /&gt;
          </motion.p>
          <motion.h1 className="hero__name" variants={heroItem}>
            {profile.name}
          </motion.h1>
          <motion.p className="hero__role" variants={heroItem}>
            {profile.focus}
          </motion.p>
          <motion.p className="hero__summary" variants={heroItem}>
            {profile.summary}
          </motion.p>
          <motion.div className="hero__actions" variants={heroItem}>
            <a className="btn btn--primary" href="#work">
              See the work
            </a>
            <Link className="btn btn--ghost" to="/contact">
              Get in touch
            </Link>
            <a className="btn btn--outline" href="Simar-Bhamra-Resume.pdf" download>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 1v8m0 0L4 6m3 3l3-3M2 11.5v.5a1 1 0 001 1h8a1 1 0 001-1v-.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Download résumé
            </a>
          </motion.div>
          <motion.div className="hero__meta" variants={heroItem}>
            <span>{profile.location}</span>
            <span className="hero__meta-sep">·</span>
            <span>4.5+ years experience</span>
            <span className="hero__meta-sep">·</span>
            <span>{profile.phone}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">stack</p>
          <h2 className="section-title">What I build with</h2>
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.label} delay={i * 0.08}>
              <div className="skill-card">
                <h3 className="skill-card__label">{group.label}</h3>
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
          <p className="eyebrow">featured case study</p>
          <h2 className="section-title">{featuredWork.name}</h2>
          <p className="featured__tagline">
            {featuredWork.tagline} —{" "}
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
                <SiteFrame name={part.name} url={featuredWork.url} variant={part.variant} accent={part.accent} />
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
          <p className="eyebrow">shipped sites</p>
          <h2 className="section-title">More live projects</h2>
          <p className="section-sub">
            Production websites built end-to-end — from design handoff to a working, responsive interface.
          </p>
        </Reveal>
        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.07}>
              <article className="project-card">
                <SiteFrame name={p.name} url={p.url} variant={p.variant} accent={p.accent} />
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
          <p className="eyebrow">experience</p>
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
    <section id="education" style={{display: "none"}}>
      <Reveal>
        <div className="wrap edu-grid">
          <div>
            <p className="eyebrow">education</p>
            <h3 className="edu-title">{education.degree}</h3>
            <p className="edu-sub">
              {education.school} · {education.period}
            </p>
          </div>
          <div>
            <p className="eyebrow">additional</p>
            <p className="edu-sub">
              <strong>Languages —</strong> {extras.languages.join(", ")}
            </p>
            <p className="edu-sub">
              <strong>Certifications —</strong> {extras.certifications.join(", ")}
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
          <p className="eyebrow">get in touch</p>
          <h2 className="section-title">Let's build something.</h2>
          <p className="contact__sub">
            Open to frontend and React roles. Send a message and I'll reply the same day.
          </p>
          <div className="contact__row">
            {/* <Link className="btn btn--primary" to="/contact">
              contact
            </Link> */}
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
        // wait a tick so the page has laid out before scrolling
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <FeaturedWork />
      <ProjectGrid />
      <Experience />
      <Skills />
      <EducationExtras />
      <ContactCTA />
    </>
  );
}
