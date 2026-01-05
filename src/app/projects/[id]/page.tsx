import { notFound } from 'next/navigation';
import { projects } from '@/lib';
import { ScreenshotGallery, VideoEmbed, Button } from '@/components';
import styles from './page.module.css';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = projects.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <section className={styles.projectDetail}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.header}>
            <h1>{project.title}</h1>
            <p className={styles.description}>{project.description}</p>
          </div>
          
          <div className={styles.problem}>
            <h2>Problem it solves</h2>
            <p>{project.problem}</p>
          </div>
          
          <div className={styles.gallery}>
            <h2>Gallery</h2>
            <ScreenshotGallery images={project.gallery} />
            <div className={styles.note}>
              Live demo available on request
            </div>
          </div>
          
          {project.videoUrl && (
            <div className={styles.video}>
              <h2>Demo Video</h2>
              <VideoEmbed url={project.videoUrl} />
            </div>
          )}
          
          <div className={styles.cta}>
            <h2>Want something like this?</h2>
            <p>{`Let's`} discuss how we can build a similar solution for your needs.</p>
            <Button href="/contact" variant="primary" size="large">
              {`Let's`} talk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}