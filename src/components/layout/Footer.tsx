import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import styles from '@/components/layout/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logoBracket}>&lt;</span>
          Alex<span className={styles.logoDot}>.</span>Dev
          <span className={styles.logoBracket}>/&gt;</span>
        </div>
        <p className={styles.copy}>
          Built with <Heart size={14} className={styles.heart} /> using React & Vite
        </p>
        <div className={styles.socials}>
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
            <Twitter size={20} />
          </a>
          <a href="mailto:alex@example.com" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
