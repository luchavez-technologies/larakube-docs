import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './download.module.css';
import {brand, stableReleased} from '../brand';
import {installCommand, canaryInstallCommand} from '../components/Landing/data';

const REPO = 'luchavez-technologies/larakube-desktop';
const RELEASES = `https://github.com/${REPO}/releases`;

type Os = 'windows' | 'linux' | 'mac';
type Channel = 'stable' | 'canary';

/**
 * The release workflow publishes every installer under a fixed name, so these
 * links need no GitHub API call (which allows only 60 per hour per network, far
 * too few for a room of people sharing one Wi-Fi).
 */
const FILES = {
  linux: 'LaraKube-Desktop-linux-x64.AppImage',
  deb: 'LaraKube-Desktop-linux-x64.deb',
  macArm: 'LaraKube-Desktop-mac-arm64.dmg',
  macIntel: 'LaraKube-Desktop-mac-x64.dmg',
} as const;

const downloadUrl = (channel: Channel, file: string) =>
  channel === 'canary'
    ? `${RELEASES}/download/canary/${file}`
    : `${RELEASES}/latest/download/${file}`;

/** Fetch, make executable and start the Linux build from inside Ubuntu. */
const wslCommand = (channel: Channel) =>
  `curl -fL -o LaraKube-Desktop.AppImage ${downloadUrl(channel, FILES.linux)}\nchmod +x LaraKube-Desktop.AppImage\n./LaraKube-Desktop.AppImage`;

function detectOs(): Os {
  if (typeof navigator === 'undefined') return 'linux';
  // ?os=windows|linux|mac shows another system's instructions.
  const forced = new URLSearchParams(window.location.search).get('os');
  if (forced === 'windows' || forced === 'linux' || forced === 'mac') return forced;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'mac';
  return 'linux';
}

const TOOLS = [
  {name: brand.cli, why: 'Runs every action the app performs.', how: 'Setup installs it.'},
  {name: 'kubectl', why: 'Talks to your Kubernetes clusters.', how: 'Setup installs it.'},
  {name: 'OpenTofu', why: 'Creates new cloud servers.', how: 'Setup installs it.'},
  {name: 'Podman', why: 'Builds your apps before deploying them.', how: 'Setup installs it (Linux and WSL).'},
];

export default function Download(): React.JSX.Element {
  const setupShot = useBaseUrl('/img/desktop/setup.webp');
  const [os, setOs] = useState<Os>('linux');
  const [channel, setChannel] = useState<Channel>(stableReleased ? 'stable' : 'canary');
  useEffect(() => setOs(detectOs()), []);

  const cli = channel === 'canary' ? canaryInstallCommand : installCommand;
  const label = os === 'windows' ? 'Windows (WSL)' : os === 'mac' ? 'macOS' : 'Linux';

  return (
    <Layout title={`Download ${brand.desktop}`} description={`Download ${brand.desktop} for Windows (WSL) or Linux.`}>
      <main className={styles.page}>
        <div className={styles.inner}>
          <Heading as="h1" className={styles.title}>
            Download {brand.desktop}
          </Heading>
          <p className={styles.lead}>
            Create servers, install your team&rsquo;s tools and deploy apps without touching a terminal. Detected:{' '}
            <strong>{label}</strong>.
          </p>

          <div className={styles.channels} role="tablist" aria-label="Release channel">
            {(['stable', 'canary'] as Channel[]).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={channel === c}
                disabled={c === 'stable' && !stableReleased}
                className={channel === c ? styles.channelOn : styles.channel}
                onClick={() => setChannel(c)}>
                {c === 'stable' ? (stableReleased ? 'Stable' : 'Stable (soon)') : 'Canary'}
              </button>
            ))}
          </div>

          <div className={styles.card}>
            <a className={styles.button} href={downloadUrl(channel, os === 'mac' ? FILES.macArm : FILES.linux)}>
              {os === 'windows' ? 'Download the Linux build (for WSL)' : `Download ${channel === 'canary' ? 'canary' : 'stable'}`}
            </a>
            <p className={styles.dim}>
              {os === 'mac' ? 'For Apple silicon (M1 or newer).' : 'AppImage for 64-bit Linux.'}{' '}
              {os === 'mac' && <a href={downloadUrl(channel, FILES.macIntel)}>Intel Mac</a>}
              {os !== 'mac' && <a href={downloadUrl(channel, FILES.deb)}>.deb package</a>}
            </p>
            {!stableReleased && (
              <p className={styles.dim}>There is no stable release yet. Canary is the newest build, so it may be broken.</p>
            )}
            {channel === 'canary' && stableReleased && (
              <p className={styles.dim}>Canary is the tip of develop and may be broken. Stable is the safe choice.</p>
            )}
            <p className={styles.dim}>
              <Link href={RELEASES}>All builds</Link>
            </p>
          </div>

          {os === 'windows' && (
            <section>
              <Heading as="h2">On Windows, run it inside WSL</Heading>
              <p>
                {brand.desktop} runs inside Windows Subsystem for Linux, which is why the download is the Linux build.
                You need Windows 11, which shows Linux apps in a normal window.
              </p>
              <ol>
                <li>
                  Open PowerShell as administrator, run <code>wsl --install</code>, and restart.
                </li>
                <li>Open the <strong>Ubuntu</strong> app. The next commands run there, not in Windows.</li>
                <li>
                  Download and start {brand.desktop} in one go (this saves the file inside Ubuntu, so you do not need
                  the button above):
                  <pre>
                    <code>{wslCommand(channel)}</code>
                  </pre>
                </li>
              </ol>
              <p>
                If it says it cannot run because of <code>FUSE</code>, run{' '}
                <code>sudo apt install -y libfuse2t64</code> (or <code>libfuse2</code> on older Ubuntu) and try again, or
                start it with <code>./LaraKube-Desktop.AppImage --appimage-extract-and-run</code>.
              </p>
            </section>
          )}

          {os === 'linux' && (
            <section>
              <Heading as="h2">Run it</Heading>
              <pre>
                <code>chmod +x LaraKube*.AppImage{'\n'}./LaraKube*.AppImage</code>
              </pre>
              <p>
                Or install the <code>.deb</code> with <code>sudo apt install ./larakube-desktop*.deb</code>.
              </p>
            </section>
          )}

          {os === 'mac' && (
            <section>
              <Heading as="h2">On macOS</Heading>
              <p>
                The build isn&rsquo;t signed yet. Right-click the app and choose Open the first time.
              </p>
            </section>
          )}

          <section>
            <Heading as="h2">First launch: Setup installs the rest</Heading>
            <p>
              Open <strong>Setup</strong> in the app. It checks what is on your machine and installs the missing
              command-line tools with one click each, including Podman on Linux and WSL.
            </p>
            <img className={styles.shot} src={setupShot} alt={`The ${brand.desktop} Setup page listing the tools it checks.`} />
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
              Prefer the terminal? The CLI installs on its own: <code>{cli}</code>. Then <strong>Deploy your first
              app</strong> or install a tool from the Tools page. See the <Link to="/docs">documentation</Link>.
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
