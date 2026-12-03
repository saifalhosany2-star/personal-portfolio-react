import { Link } from 'react-router-dom';
import { profile } from '../data/site.js';
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div><span className="footer-brand">{profile.name}<span>.</span></span><p>Learning, creating, and improving through purposeful projects.</p></div>
        <div className="footer-side"><div className="footer-links"><Link to="/about">About</Link><Link to="/projects">Work</Link><Link to="/contact">Contact</Link></div><small>© {new Date().getFullYear()} {profile.name}. Built with React.</small></div>
      </div>
    </footer>
  );
}
