import Image from 'next/image';
import styles from './ScreenshotGallery.module.css';
import { portfolioTestImg } from '@/assets';

interface ScreenshotGalleryProps {
  images: string[];
}

const ScreenshotGallery = ({ images }: ScreenshotGalleryProps) => {
  return (
    <div className={styles.gallery}>
      {images.map((src, index) => (
        <div key={index} className={styles.imageContainer}>
          <div className={styles.imagePlaceholder}>
            <Image 
                src={portfolioTestImg}
                alt="project image"
                width={40}
                height={20}
            />
            {/* Replace with actual Image component when images are available */}
            <div className={styles.placeholder}>
              Screenshot {index + 1}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScreenshotGallery;