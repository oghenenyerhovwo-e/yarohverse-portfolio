import { projects } from '@/lib';
import { ProjectCard } from '@/components';
import styles from './page.module.css';

export default function ProjectsPage() {
  return (
    <section className={styles.projectsPage}>
      <div className="container">
        <div className={styles.header}>
          <h1>Projects</h1>
          <p className={styles.subtitle}>
            Practical solutions that save time, reduce errors, and improve efficiency.
          </p>
        </div>
        
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}