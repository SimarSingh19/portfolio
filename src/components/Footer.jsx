import { profile } from "../data";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/sunny_singhss?igsh=NXdxeWVzdzlxenR5&utm_source=qr",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/simar-bhamra-773155191?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 10.2v5.2M8 8.3v.1M11.2 15.4v-3.2c0-1.1.8-2 1.9-2s1.9.9 1.9 2v3.2M11.2 10.2v5.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4.4 7l7.6 6 7.6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__panel">
        <div className="site-footer__brand">
          <span className="site-footer__eyebrow">Let’s connect</span>
          <div className="site-footer__name">{profile.name}</div>
          <div className="site-footer__location">{profile.location}</div>
          {/* <span className="site-footer__tag">Available for freelance & collaborations</span> */}
        </div>

        <div className="site-footer__contact">
          <a href={`mailto:${profile.email}`} className="site-footer__mail">
            {profile.email}
          </a>
          <div className="site-footer__social" aria-label="Social links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* <div className="wrap site-footer__bottom">
        <span>© {new Date().getFullYear()}</span>
        <span>Built with React</span>
      </div> */}
    </footer>
  );
}
