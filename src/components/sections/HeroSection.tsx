import { Github, Linkedin, ArrowDown, Download } from 'lucide-react';
import styles from '@/components/sections/HeroSection.module.css';

export default function HeroSection() {
  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.grid} />
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.blob3} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for work
        </div>

        <h1 className={styles.heading}>
          Hi, I'm <span className={styles.name}>Alex Johnson</span>
        </h1>

        <div className={styles.roles}>
          <span className={styles.role}>Full-Stack Developer</span>
          <span className={styles.divider}>·</span>
          <span className={styles.role}>UI/UX Designer</span>
          <span className={styles.divider}>·</span>
          <span className={styles.role}>Open Source Enthusiast</span>
        </div>

        <p className={styles.bio}>
          I craft beautiful, performant web experiences with modern technologies.
          Passionate about clean code, great design, and building products that make a difference.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryBtn}>
            View My Work
          </a>
          <a href="/resume.pdf" className={styles.secondaryBtn} download>
            <Download size={16} />
            Download CV
          </a>
        </div>

        <div className={styles.socials}>
          <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
            <Github size={22} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
            <Linkedin size={22} />
          </a>
        </div>
      </div>

      <button className={styles.scrollDown} onClick={scrollToAbout} aria-label="Scroll down">
        <ArrowDown size={20} />
      </button>
    </section>
  );
}
