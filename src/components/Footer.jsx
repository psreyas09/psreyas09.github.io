import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>
          {profile.name} · {profile.location} · {year}
        </span>
        <a href="#top" className="footer-back">
          <span>Back to top</span>
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
