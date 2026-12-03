import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data/site.js';

const links = [
  { to: '/', text: 'Home', end: true },
  { to: '/about', text: 'About me' },
  { to: '/projects', text: 'Projects' },
  { to: '/contact', text: 'Contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  // React reuses the component across routes; keyed menu closes on navigation.
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" aria-label="Noor Imran, homepage" onClick={() => setOpen(false)}>
          <span className="brand-mark">NI<span className="brand-dot">.</span></span>
          <span className="brand-text">NOOR IMRAN<span>PORTFOLIO</span></span>
        </NavLink>
        <button type="button" className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="primary-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="primary-nav" key={pathname} className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(link => (
            <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}>{link.text}</NavLink>
          ))}
          <a className="nav-github" href={profile.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
