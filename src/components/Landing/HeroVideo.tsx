import React from 'react';

import styles from './HeroVideo.module.css';
import Icon from './Icon';
import type { Video } from './data';

/** The Hero's lead media slot — the flagship video (playlist's first entry), replacing the old screenshot carousel. */
export default function HeroVideo({ video, onPlay }: { video: Video; onPlay: () => void }): React.JSX.Element {
  return (
    <button type="button" className={styles.hero} onClick={onPlay} aria-label={`Play video: ${video.title}`}>
      <img
        className={styles.thumb}
        src={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
        alt=""
        loading="eager"
      />
      <span className={styles.badge}>
        <Icon name="video" size={14} />
        Watch the demo
      </span>
      <span className={styles.playIcon}><Icon name="playCircle" size={64} /></span>
      <span className={styles.title}>{video.title}</span>
    </button>
  );
}
