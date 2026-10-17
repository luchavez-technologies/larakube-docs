import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import {COMMONS_LABELS, STATUS_LABELS, getFramework} from '@site/src/data/frameworks';
import styles from './styles.module.css';

/** The logo, command and honest status that open every framework page. */
export default function FrameworkHeader({slug}: {slug: string}): React.JSX.Element {
  const framework = getFramework(slug);
  const commands = [framework.command, ...framework.aliases];

  return (
    <div className={styles.header}>
      <ThemedImage
        className={styles.logo}
        alt={`${framework.name} logo`}
        sources={{light: framework.icon, dark: framework.iconDark ?? framework.icon}}
      />
      <div className={styles.body}>
        <p className={styles.tagline}>{framework.tagline}</p>
        <div className={styles.commands}>
          {commands.map((command) => (
            <code key={command}>larakube {command}</code>
          ))}
        </div>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles[framework.status]}`}>{STATUS_LABELS[framework.status]}</span>
          <span className={styles.badge}>{COMMONS_LABELS[framework.commons]}</span>
          <span className={styles.badge}>{framework.language}</span>
          <span className={styles.badge}>Scaffolds via {framework.scaffoldsVia}</span>
        </div>
      </div>
    </div>
  );
}
