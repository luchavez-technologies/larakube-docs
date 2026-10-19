import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './download.module.css';
import { brand, stableReleased } from '../brand';
import Icon from '../components/Landing/Icon';
import {
  installCommand,
  canaryInstallCommand,
  winInstallCommand,
  winCanaryInstallCommand,
} from '../components/Landing/data';
import {
  FILES,
  downloadUrl,
  type Channel,
} from '../components/Landing/DownloadDropdown';

const REPO = 'luchavez-technologies/larakube-desktop';
const RELEASES = `https://github.com/${REPO}/releases`;

type Os = 'mac' | 'windows' | 'linux';

function detectInitialOs(): Os {
  if (typeof navigator === 'undefined') return 'mac';
  const forced = new URLSearchParams(window.location.search).get('os');
  if (forced === 'windows' || forced === 'linux' || forced === 'mac') return forced;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  return 'mac';
}

const TOOLS = [
  { name: brand.cli, why: 'Runs every action the app performs.', how: 'Setup installs it.' },
  { name: 'kubectl', why: 'Talks to your Kubernetes clusters.', how: 'Setup installs it.' },
  { name: 'OpenTofu', why: 'Creates new cloud servers.', how: 'Setup installs it.' },
  { name: 'Podman', why: 'Builds your apps before deploying them.', how: 'Setup installs it (Linux and WSL).' },
];

export default function Download(): React.JSX.Element {
  const setupShot = useBaseUrl('/img/desktop/setup.webp');
  const [os, setOs] = useState<Os>('mac');
  const [detectedOs, setDetectedOs] = useState<Os | null>(null);
  const [channel, setChannel] = useState<Channel>(stableReleased ? 'stable' : 'canary');
  const [copiedCli, setCopiedCli] = useState(false);

  useEffect(() => {
    const detected = detectInitialOs();
    setOs(detected);
    setDetectedOs(detected);
  }, []);

  const cliCommand =
    os === 'windows'
      ? channel === 'canary'
        ? winCanaryInstallCommand
        : winInstallCommand
      : channel === 'canary'
      ? canaryInstallCommand
      : installCommand;

  const copyCli = () => {
    navigator.clipboard.writeText(cliCommand);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <Layout
      title={`Download ${brand.desktop}`}
      description={`Download ${brand.desktop} for macOS, Windows or Linux.`}
    >
      <main className={styles.page}>
        <div className={styles.inner}>
          <Heading as="h1" className={styles.title}>
            Download {brand.desktop}
          </Heading>
          <p className={styles.lead}>
            Create servers, install your team&rsquo;s tools and deploy apps without touching a terminal.
          </p>

          <div className={styles.topControls}>
            <div className={styles.platformTabs} role="tablist" aria-label="Select Operating System">
              <button
                type="button"
                role="tab"
                aria-selected={os === 'mac'}
                className={`${styles.platformTab} ${os === 'mac' ? styles.platformTabActive : ''}`}
                onClick={() => setOs('mac')}
              >
                <Icon name="apple" size={16} />
                <span>macOS</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={os === 'windows'}
                className={`${styles.platformTab} ${os === 'windows' ? styles.platformTabActive : ''}`}
                onClick={() => setOs('windows')}
              >
                <Icon name="windows" size={16} />
                <span>Windows</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={os === 'linux'}
                className={`${styles.platformTab} ${os === 'linux' ? styles.platformTabActive : ''}`}
                onClick={() => setOs('linux')}
              >
                <Icon name="linux" size={16} />
                <span>Linux</span>
              </button>
            </div>

            <div className={styles.channels} role="tablist" aria-label="Release channel">
              {(['stable', 'canary'] as Channel[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={channel === c}
                  disabled={c === 'stable' && !stableReleased}
                  className={channel === c ? styles.channelOn : styles.channel}
                  onClick={() => setChannel(c)}
                >
                  {c === 'stable' ? (stableReleased ? 'Stable' : 'Stable (soon)') : 'Canary'}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            {detectedOs === os && (
              <div className={styles.detectedBanner}>
                <Icon name="check" size={14} />
                <span>Auto-detected for your current operating system</span>
              </div>
            )}

            {os === 'mac' && (
              <>
                <div className={styles.downloadButtons}>
                  <a className={styles.button} href={downloadUrl(channel, FILES.macArm)}>
                    <Icon name="apple" size={20} />
                    <span>Download for Mac (Apple Silicon)</span>
                  </a>
                  <a className={styles.buttonSecondary} href={downloadUrl(channel, FILES.macIntel)}>
                    <Icon name="apple" size={18} />
                    <span>Intel Mac (.dmg)</span>
                  </a>
                </div>
                <p className={styles.dim}>
                  Requires macOS 12 (Monterey) or later. The build is in preview: right-click the app and choose <strong>Open</strong> the first time.
                </p>
              </>
            )}

            {os === 'windows' && (
              <>
                <div className={styles.downloadButtons}>
                  <a className={styles.button} href={downloadUrl(channel, FILES.win)}>
                    <Icon name="windows" size={20} />
                    <span>Download for Windows (AMD64)</span>
                  </a>
                </div>
                <p className={styles.dim}>
                  Requires 64-bit Windows 10/11 with WSL2. When Windows SmartScreen appears, choose <strong>More info</strong> &rarr; <strong>Run anyway</strong>.
                </p>
              </>
            )}

            {os === 'linux' && (
              <>
                <div className={styles.downloadButtons}>
                  <a className={styles.button} href={downloadUrl(channel, FILES.linuxAppImage)}>
                    <Icon name="linux" size={20} />
                    <span>Download AppImage (64-bit)</span>
                  </a>
                  <a className={styles.buttonSecondary} href={downloadUrl(channel, FILES.linuxDeb)}>
                    <Icon name="download" size={18} />
                    <span>Debian / Ubuntu (.deb)</span>
                  </a>
                </div>
                <p className={styles.dim}>
                  Requires glibc 2.31+ or modern systemd Linux distributions with rootless Podman.
                </p>
              </>
            )}

            {!stableReleased && (
              <p className={styles.dim}>
                There is no stable release yet. Canary is the newest automated build.
              </p>
            )}
            {channel === 'canary' && stableReleased && (
              <p className={styles.dim}>
                Canary is built from the tip of develop. Stable is recommended for production.
              </p>
            )}
          </div>

          <section>
            <Heading as="h2">All Platforms & Architectures</Heading>
            <p className={styles.dim}>Need an installer for a teammate on another operating system? Grab direct builds below:</p>
            <div className={styles.matrixGrid}>
              <div className={styles.matrixCard}>
                <div className={styles.matrixHeader}>
                  <Icon name="apple" size={18} />
                  <span>macOS</span>
                </div>
                <div className={styles.matrixList}>
                  <a className={styles.matrixLink} href={downloadUrl(channel, FILES.macArm)}>
                    <Icon name="download" size={14} />
                    <span>Apple Silicon (.dmg)</span>
                  </a>
                  <a className={styles.matrixLink} href={downloadUrl(channel, FILES.macIntel)}>
                    <Icon name="download" size={14} />
                    <span>Intel x86_64 (.dmg)</span>
                  </a>
                </div>
              </div>

              <div className={styles.matrixCard}>
                <div className={styles.matrixHeader}>
                  <Icon name="windows" size={18} />
                  <span>Windows</span>
                </div>
                <div className={styles.matrixList}>
                  <a className={styles.matrixLink} href={downloadUrl(channel, FILES.win)}>
                    <Icon name="download" size={14} />
                    <span>Windows x64 (.exe)</span>
                  </a>
                </div>
              </div>

              <div className={styles.matrixCard}>
                <div className={styles.matrixHeader}>
                  <Icon name="linux" size={18} />
                  <span>Linux</span>
                </div>
                <div className={styles.matrixList}>
                  <a className={styles.matrixLink} href={downloadUrl(channel, FILES.linuxAppImage)}>
                    <Icon name="download" size={14} />
                    <span>AppImage x64</span>
                  </a>
                  <a className={styles.matrixLink} href={downloadUrl(channel, FILES.linuxDeb)}>
                    <Icon name="download" size={14} />
                    <span>Debian / Ubuntu (.deb)</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section>
            <Heading as="h2">Prefer the Command Line?</Heading>
            <p>
              The standalone LaraKube CLI provides all core features directly in your shell without a GUI.
              <strong> If you use {brand.desktop}, the CLI is already installed and updated for you</strong>—no separate terminal installation needed.
            </p>
            <div className={styles.cliBox}>
              <code>{cliCommand}</code>
              <button type="button" className={styles.cliCopyBtn} onClick={copyCli}>
                <Icon name={copiedCli ? 'check' : 'copy'} size={14} />
                <span>{copiedCli ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            {os === 'windows' && (
              <p className={styles.dim} style={{ marginTop: '8px', fontSize: '0.8125rem' }}>
                Run this in PowerShell for native Windows, or run <code>curl -fsSL https://docs.larakube.app/install.sh | bash</code> inside your WSL terminal.
              </p>
            )}
          </section>

          <section>
            <Heading as="h2">First launch: Setup installs the rest</Heading>
            <p>
              Open <strong>Setup</strong> in the app. It checks what is on your machine and installs missing
              command-line tools with one click each, including Podman on Linux and WSL.
            </p>
            <img
              className={styles.shot}
              src={setupShot}
              alt={`The ${brand.desktop} Setup page listing the tools it checks.`}
            />
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Why</th>
                  <th>How</th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((t) => (
                  <tr key={t.name}>
                    <td>{t.name}</td>
                    <td>{t.why}</td>
                    <td>{t.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Ready to learn more? Check out the <Link to="/docs">documentation</Link> and the{' '}
              <Link to="/docs/onboarding/first-app">First App Tutorial</Link>.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
