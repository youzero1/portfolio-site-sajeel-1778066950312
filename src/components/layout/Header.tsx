import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/layout/Header.module.css';
import type { NavItem } from '@/types';

const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo} onClick={() => setMobileOpen(false)}>
          <span className={styles.logoBracket}>&lt;</span>
          Alex<span className={styles.logoDot}>.</span>Dev
          <span className={styles.logoBracket}>/&gt;</span>
        </a>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              className={styles.navLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
          <a href="#contact" className={styles.ctaBtn}>
            Hire Me
          </a>
        </nav>

        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              className={styles.mobileNavLink}
              onClick={() => handleNavClick(item.href)}
            >
              {item.label}
            </button>
          ))}
          <a href="#contact" className={styles.mobileCta} onClick={() => setMobileOpen(false)}>
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
