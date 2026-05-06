import { Code2, Palette, Zap, Users } from 'lucide-react';
import styles from '@/components/sections/AboutSection.module.css';

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '10k+', label: 'Lines of Code' },
];

const VALUES = [
  {
    icon: Code2,
    title: 'Clean Code',
    desc: 'I write maintainable, well-documented code that scales with your business.',
  },
  {
    icon: Palette,
    title: 'Great Design',
    desc: 'Pixel-perfect UI with attention to detail, accessibility, and UX.',
  },
  {
    icon: Zap,
    title: 'Performance',
    desc: 'Optimized apps that load fast and run smoothly on all devices.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    desc: 'Strong communicator who thrives in cross-functional teams.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>About Me</span>
          <h2 className={styles.title}>Turning Ideas into <span className={styles.highlight}>Digital Reality</span></h2>
        </div>

        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              I'm a full-stack developer based in San Francisco with over 5 years of experience
              building web applications. I specialize in React, Node.js, and modern cloud infrastructure.
            </p>
            <p>
              When I'm not coding, you'll find me contributing to open source projects, writing technical
              blog posts, or exploring the latest in AI and machine learning. I believe in continuous
              learning and sharing knowledge with the community.
            </p>
            <p>
              My approach combines technical excellence with creative problem-solving to deliver
              products that users love and businesses rely on.
            </p>
          </div>

          <div className={styles.values}>
            {VALUES.map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <div className={styles.valueIcon}>
                  <v.icon size={22} />
                </div>
                <div>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
