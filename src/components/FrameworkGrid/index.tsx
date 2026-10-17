import React from 'react';
import Link from '@docusaurus/Link';
import ThemedImage from '@theme/ThemedImage';
import {FRAMEWORKS, FRAMEWORK_GROUPS, STATUS_LABELS} from '@site/src/data/frameworks';
import styles from './styles.module.css';

/** Every framework, grouped by language, each card linking to its page. */
export default function FrameworkGrid(): React.JSX.Element {
  return (
    <div>
      {FRAMEWORK_GROUPS.map((group) => (
        <section key={group} className={styles.group}>
          <h2 className={styles.groupTitle}>{group}</h2>
          <div className={styles.grid}>
            {FRAMEWORKS.filter((framework) => framework.group === group).map((framework) => (
              <Link key={framework.slug} to={`/docs/frameworks/${framework.slug}`} className={styles.card}>
                <ThemedImage
                  className={styles.logo}
                  alt=""
                  sources={{light: framework.icon, dark: framework.iconDark ?? framework.icon}}
                />
                <span className={styles.name}>{framework.name}</span>
                <code className={styles.command}>{framework.command}</code>
                <span className={styles.status}>{STATUS_LABELS[framework.status]}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
