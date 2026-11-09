import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

import styles from './VideoCarousel.module.css';
import Icon from './Icon';
import type { Video } from './data';

const BREAKPOINTS = { '(min-width: 900px)': { slidesToScroll: 3 } };

function Thumb({ video, onPlay }: { video: Video; onPlay: () => void }): React.JSX.Element {
  return (
    <button type="button" className={styles.thumb} onClick={onPlay} aria-label={`Play video: ${video.title}`}>
      <img
        className={styles.thumbImg}
        src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
      />
      <span className={styles.thumbPlay}><Icon name="playCircle" size={48} /></span>
      <span className={styles.thumbTitle}>{video.title}</span>
    </button>
  );
}

function Lightbox({ video, onClose }: { video: Video | null; onClose: () => void }): React.JSX.Element {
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

export default function VideoCarousel({ videos }: { videos: Video[] }): React.JSX.Element {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [active, setActive] = useState<Video | null>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const [emblaRef, embla] = useEmblaCarousel(
    { loop: true, slidesToScroll: 1, breakpoints: BREAKPOINTS },
    reducedMotion ? [] : [Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })],
  );

  const [selectedSnap, setSelectedSnap] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelectedSnap(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    setSnaps(embla.scrollSnapList());
    onSelect();
    embla.on('select', onSelect);
    embla.on('reInit', onSelect);
    return () => {
      embla.off('select', onSelect);
      embla.off('reInit', onSelect);
    };
  }, [embla, onSelect]);

  return (
    <div className={styles.carousel}>
      <div className={styles.frame}>
        <div className={styles.viewport} ref={emblaRef}>
          <div className={styles.container}>
            {videos.map((video) => (
              <div className={styles.slide} key={video.youtubeId}>
                <Thumb video={video} onPlay={() => setActive(video)} />
              </div>
            ))}
          </div>
        </div>
        <button type="button" className={styles.navPrev} aria-label="Previous videos" onClick={() => embla?.scrollPrev()}>
          <Icon name="chevronLeft" size={18} />
        </button>
        <button type="button" className={styles.navNext} aria-label="Next videos" onClick={() => embla?.scrollNext()}>
          <Icon name="chevronRight" size={18} />
        </button>
      </div>
      {snaps.length > 1 && (
        <div className={styles.dots} role="tablist" aria-label="Video pages">
          {snaps.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selectedSnap}
              aria-label={`Videos page ${i + 1}`}
              className={i === selectedSnap ? styles.dotOn : styles.dot}
              onClick={() => embla?.scrollTo(i)}
            />
          ))}
        </div>
      )}
      <Lightbox video={active} onClose={() => setActive(null)} />
    </div>
  );
}
