import React from 'react';
import ProjectCard from './ProjectCard';
import styles from './ProjectsSection.module.css';
import { projects } from '@/lib';

const ProjectsSection: React.FC = () => {

  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <h2 className="section-title">Real-World Solutions {`I'm`} Building</h2>
        <p className="section-subtitle">
          Each project solves a specific problem. These are custom solutions designed to deliver tangible results.
        </p>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
        <div className={styles.projectsNote}>
          <p>💡 <strong>All projects are built to solve real problems.</strong> Even in-progress solutions deliver working functionality that addresses core needs.</p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;