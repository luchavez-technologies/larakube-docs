import React from 'react';
import Link from '@docusaurus/Link';
import Icon from './Icon';
import styles from './HireMe.module.css';

// A slim "open to work" strip from LaraKube's author, shown under the hero.
// Remove this component (and its use in src/pages/index.tsx) once hired.
const PORTFOLIO = 'https://james.luchtech.dev';
const RESUME = 'https://james.luchtech.dev/resume.pdf';

export default function HireMe(): React.JSX.Element {
  return (
    <aside className={styles.strip} aria-label="The author of LaraKube is open to work">
      <span className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        Open to work
      </span>
      <p className={styles.text}>
        <strong>Finding LaraKube useful?</strong>{' '}
        I’m James, the developer behind it, and I’m looking for a remote Laravel or platform role. You can help by
        hiring me or passing my name to a team that’s hiring.
      </p>
      <div className={styles.actions}>
        <Link className={styles.primary} to={PORTFOLIO}>
          Portfolio
          <Icon name="external" size={15} />
        </Link>
        <Link className={styles.ghost} to={RESUME}>
          <Icon name="download" size={15} />
          Résumé
        </Link>
      </div>
    </aside>
  );
}
