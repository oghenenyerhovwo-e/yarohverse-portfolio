import styles from './VideoEmbed.module.css';

interface VideoEmbedProps {
  url: string;
}

const VideoEmbed = ({ url }: VideoEmbedProps) => {
  return (
    <div className={styles.videoContainer}>
      <div className={styles.videoPlaceholder}>
        <div className={styles.placeholderContent}>
          <div className={styles.playIcon}>▶</div>
          <p>Demo video would be embedded here</p>
          <small>Video URL: {url}</small>
        </div>
      </div>
    </div>
  );
};

export default VideoEmbed;