import { Briefcase, Calendar, ChevronRight } from 'lucide-react';
import styles from '@/components/sections/ExperienceSection.module.css';
import type { Experience } from '@/types';

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: 'TechCorp Inc.',
    role: 'Senior Full-Stack Engineer',
    period: '2022 – Present',
    description: 'Leading a team of 5 engineers to build and scale a SaaS platform serving 100k+ users. Architected microservices migration, reducing latency by 40%. Mentoring junior developers and establishing best practices.',
    tags: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'GraphQL'],
  },
  {
    id: 2,
    company: 'StartupXYZ',
    role: 'Frontend Lead',
    period: '2020 – 2022',
    description: 'Built the entire frontend from scratch using React and TypeScript. Implemented a design system that reduced development time by 30%. Collaborated closely with the product and design teams.',
    tags: ['React', 'TypeScript', 'Figma', 'Storybook'],
  },
  {
    id: 3,
    company: 'Digital Agency Co.',
    role: 'Web Developer',
    period: '2019 – 2020',
    description: 'Developed responsive websites and web apps for various clients across e-commerce, fintech, and media industries. Focused on performance optimization and cross-browser compatibility.',
    tags: ['JavaScript', 'Vue.js', 'PHP', 'MySQL'],
  },
  {
    id: 4,
    company: 'Freelance',
    role: 'Independent Developer',
    period: '2018 – 2019',
    description: 'Worked with early-stage startups to build MVPs and prototypes. Delivered 15+ projects on time and within budget, earning a 5-star rating from all clients.',
    tags: ['React', 'Node.js', 'MongoDB', 'Heroku'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Career</span>
          <h2 className={styles.title}>Work <span className={styles.highlight}>Experience</span></h2>
          <p className={styles.subtitle}>
            My professional journey and the companies I've had the pleasure of working with.
          </p>
        </div>

        <div className={styles.timeline}>
          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className={styles.item}>
              <div className={styles.connector}>
                <div className={styles.iconWrap}>
                  <Briefcase size={18} />
                </div>
                {index < EXPERIENCES.length - 1 && <div className={styles.line} />}
              </div>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                </div>
                <p className={styles.description}>{exp.description}</p>
                <div className={styles.tags}>
                  {exp.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      <ChevronRight size={10} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
