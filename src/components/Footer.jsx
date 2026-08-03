import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <span>{profile.name}</span>
        <span>{profile.location}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
