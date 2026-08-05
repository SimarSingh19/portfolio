import { profile, socialLinks } from "../data";
import SocialIcon from "./SocialIcon";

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
                <SocialIcon name={link.icon} />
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
