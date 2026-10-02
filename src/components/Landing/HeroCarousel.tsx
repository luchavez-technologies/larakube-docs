import React, {useEffect, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './HeroCarousel.module.css';
import {brand} from '../../brand';

const SLIDES = [
  {src: '/img/desktop/fleet.webp', title: 'Your fleet at a glance', alt: 'the fleet dashboard with servers, projects and recent activity'},
  {src: '/img/desktop/create-server.webp', title: 'Create a server in minutes', alt: 'the Create a server page with DigitalOcean, Hetzner, Google Cloud and AWS'},
  {src: '/img/desktop/tools.webp', title: 'Install tools in a click', alt: 'the Tools page with installed and available cluster tools'},
  {src: '/img/desktop/create-project.webp', title: 'Start an app in any framework', alt: 'the New project page with Laravel selected'},
  {src: '/img/desktop/setup.webp', title: 'Setup installs what it needs', alt: 'the Setup page checking command-line tools and cloud accounts'},
];

const INTERVAL_MS = 5000;

/** Auto-rotating product screenshots; pauses on hover and when the visitor prefers reduced motion. */
export default function HeroCarousel(): React.JSX.Element {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const base = useBaseUrl('/');
  const urls = SLIDES.map((slide) => `${base}${slide.src.replace(/^\//, '')}`);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className={styles.carousel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div className={styles.frame}>
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            className={i === index ? styles.slideOn : styles.slide}
            src={urls[i]}
            alt={`${brand.desktop}: ${slide.alt}`}
            aria-hidden={i !== index}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>
      <div className={styles.controls}>
        <span className={styles.caption}>{SLIDES[index].title}</span>
        <div className={styles.dots} role="tablist" aria-label="Screenshots">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              role="tab"
              aria-selected={i === index}
              aria-label={slide.title}
              className={i === index ? styles.dotOn : styles.dot}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
