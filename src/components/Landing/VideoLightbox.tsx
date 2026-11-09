import React, { useEffect } from 'react';

import styles from './VideoLightbox.module.css';
import Icon from './Icon';
import type { Video } from './data';

/** One shared instance per page — rendered once, opened by whichever thumbnail (Hero or carousel) was clicked. */
export default function VideoLightbox({ video, onClose }: { video: Video | null; onClose: () => void }): React.JSX.Element {
  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [video, onClose]);

  return (
    <div className={video ? styles.lightboxOpen : styles.lightbox} aria-hidden={!video}>
      <div className={styles.lightboxBackdrop} onClick={onClose} />
      <div className={styles.lightboxFrame}>
        <button type="button" className={styles.lightboxClose} aria-label="Close video" onClick={onClose}>
          <Icon name="x" size={18} />
        </button>
        <div className={styles.lightboxEmbed}>
          {video && (
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </div>
  );
}
