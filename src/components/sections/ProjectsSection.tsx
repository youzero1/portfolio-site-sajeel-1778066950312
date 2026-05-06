import { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import clsx from 'clsx';
import styles from '@/components/sections/ProjectsSection.module.css';
import type { Project } from '@/types';

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'AI Dashboard',
    description: 'A real-time analytics platform powered by machine learning. Features live data visualization, predictive modeling, and natural language querying.',
    tags: ['React', 'Python', 'TensorFlow', 'WebSocket'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #6c63ff 0%, #ff6584 100%)',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-stack marketplace with payment processing, inventory management, and real-time order tracking. Handles 10k+ daily transactions.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #43d9ad 0%, #6c63ff 100%)',
  },
  {
    id: 3,
    title: 'Design System',
    description: 'A comprehensive component library with 100+ components, Storybook documentation, and automated visual regression testing.',
    tags: ['React', 'TypeScript', 'Storybook', 'Jest'],
    githubUrl: '#',
    featured: true,
    gradient: 'linear-gradient(135deg, #ffb86c 0%, #ff6584 100%)',
  },
  {
    id: 4,
    title: 'DevOps Toolkit',
    description: 'CLI tool for automating deployment pipelines, infrastructure provisioning, and monitoring setup across multiple cloud providers.',
    tags: ['Go', 'Docker', 'Terraform', 'AWS'],
    githubUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #6c63ff 0%, #43d9ad 100%)',
  },
  {
    id: 5,
    title: 'Social App',
    description: 'A privacy-first social networking app with end-to-end encryption, decentralized storage, and real-time messaging.',
    tags: ['React Native', 'Node.js', 'IPFS', 'WebRTC'],
    liveUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #ff6584 0%, #ffb86c 100%)',
  },
  {
    id: 6,
    title: 'Open Source CLI',
    description: 'A developer productivity tool with 2k+ GitHub stars. Automates repetitive tasks and integrates with popular development workflows.',
    tags: ['Node.js', 'TypeScript', 'Shell'],
    githubUrl: '#',
    featured: false,
    gradient: 'linear-gradient(135deg, #43d9ad 0%, #ffb86c 100%)',
  },
];

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? PROJECTS : PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Portfolio</span>
          <h2 className={styles.title}>Featured <span className={styles.highlight}>Projects</span></h2>
          <p className={styles.subtitle}>
            A selection of my recent work — from side projects to client engagements.
          </p>
        </div>

        <div className={styles.grid}>
          {displayed.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className={styles.more}>
          <button
            className={styles.moreBtn}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show Less' : 'View All Projects'}
          </button>
        </div>
      </div>
    </section>
  );
}

type ProjectCardProps = { project: Project };

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className={clsx(styles.card, project.featured && styles.featured)}>
      <div className={styles.cardTop} style={{ background: project.gradient }}>
        <div className={styles.cardTopInner}>
          {project.featured && (
            <span className={styles.featuredBadge}>
              <Star size={12} /> Featured
            </span>
          )}
        </div>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.cardActions}>
          {project.githubUrl && (
            <a href={project.githubUrl} className={styles.iconLink} target="_blank" rel="noreferrer">
              <Github size={18} />
              <span>Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} className={styles.iconLink} target="_blank" rel="noreferrer">
              <ExternalLink size={18} />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
