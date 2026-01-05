import Link from 'next/link';
import { Button, ProjectCard } from '@/components';
import styles from './page.module.css';
import { services, projects } from '@/lib';

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.headline}>
              I help schools and growing businesses automate manual work using practical digital solutions.
            </h1>
            <p className={styles.subheadline}>
              From result management systems to internal business tools, I build systems that save time and reduce stress.
            </p>
            <div className={styles.ctaGroup}>
              <Button href="/contact" variant="primary">
                Talk to me
              </Button>
              <Button href="/projects" variant="secondary">
                View my work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.services}>
        <div className="container">
          <h2>Services</h2>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <div key={service.id} className={styles.serviceCard}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className={styles.projects}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Recent Projects</h2>
            <Link href="/projects" className={styles.viewAll}>
              View all projects →
            </Link>
          </div>
          <div className={styles.projectsGrid}>
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to automate your manual processes?</h2>
            <p>{`Let's`} discuss how we can save you time and reduce errors.</p>
            <Button href="/contact" variant="primary" size="large">
              Start the conversation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}