import { useState } from 'react';
import clsx from 'clsx';
import styles from '@/components/sections/SkillsSection.module.css';
import type { Skill } from '@/types';

const SKILLS: Skill[] = [
  { name: 'React', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Next.js', level: 88, category: 'Frontend' },
  { name: 'CSS / Sass', level: 92, category: 'Frontend' },
  { name: 'Framer Motion', level: 80, category: 'Frontend' },
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'Python', level: 78, category: 'Backend' },
  { name: 'PostgreSQL', level: 82, category: 'Backend' },
  { name: 'GraphQL', level: 75, category: 'Backend' },
  { name: 'Redis', level: 70, category: 'Backend' },
  { name: 'Docker', level: 80, category: 'DevOps' },
  { name: 'AWS', level: 72, category: 'DevOps' },
  { name: 'Kubernetes', level: 65, category: 'DevOps' },
  { name: 'CI/CD', level: 78, category: 'DevOps' },
  { name: 'Figma', level: 85, category: 'Design' },
  { name: 'Illustrator', level: 70, category: 'Design' },
];

const CATEGORIES = ['All', 'Frontend', 'Backend', 'DevOps', 'Design'];

export default function SkillsSection() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? SKILLS : SKILLS.filter((s) => s.category === active);

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Skills & Tools</span>
          <h2 className={styles.title}>My <span className={styles.highlight}>Tech Stack</span></h2>
          <p className={styles.subtitle}>
            Technologies I work with to build modern, scalable applications.
          </p>
        </div>

        <div className={styles.tabs}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={clsx(styles.tab, active === cat && styles.tabActive)}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((skill) => (
            <div key={skill.name} className={styles.skillCard}>
              <div className={styles.skillHeader}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>
              <div className={styles.progressBg}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
              <span className={styles.skillCategory}>{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
