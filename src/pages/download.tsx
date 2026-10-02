import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './download.module.css';
import {brand} from '../brand';
import {installCommand, canaryInstallCommand} from '../components/Landing/data';

const REPO = 'luchavez-technologies/larakube-desktop';
const RELEASES = `https://github.com/${REPO}/releases`;

type Os = 'windows' | 'linux' | 'mac';
type Channel = 'stable' | 'canary';
type Asset = {name: string; browser_download_url: string; size: number};
type Release = {tag_name: string; name: string; assets: Asset[]; html_url: string};

function detectOs(): Os {
  if (typeof navigator === 'undefined') return 'linux';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'mac';
  return 'linux';
}

/** The installer a visitor should get: Windows users run the Linux build inside WSL. */
function pick(assets: Asset[], os: Os): Asset | undefined {
  const find = (re: RegExp) => assets.find((a) => re.test(a.name));
  if (os === 'mac') return find(/arm64.*\.dmg$/i) ?? find(/\.dmg$/i);
  return find(/\.AppImage$/i) ?? find(/\.deb$/i);
}

const mb = (bytes: number) => `${Math.round(bytes / 1024 / 1024)} MB`;

const TOOLS = [
  {name: brand.cli, why: 'Runs every action the app performs.', how: 'Setup installs it.'},
  {name: 'kubectl', why: 'Talks to your Kubernetes clusters.', how: 'Setup installs it.'},
  {name: 'OpenTofu', why: 'Creates new cloud servers.', how: 'Setup installs it.'},
  {name: 'Docker or Podman', why: 'Builds your apps before deploying them.', how: 'You install one of them yourself.'},
];

export default function Download(): React.JSX.Element {
  const setupShot = useBaseUrl('/img/desktop/setup.webp');
  const [os, setOs] = useState<Os>('linux');
  const [channel, setChannel] = useState<Channel>('stable');
  const [release, setRelease] = useState<Release | null>(null);
  const [failed, setFailed] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => setOs(detectOs()), []);

  useEffect(() => {
    let live = true;
    setRelease(null);
    setFailed(false);
    setMissing(false);
    const url =
      channel === 'canary'
        ? `https://api.github.com/repos/${REPO}/releases/tags/canary`
        : `https://api.github.com/repos/${REPO}/releases/latest`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: Release) => live && setRelease(data))
      .catch((e: Error) => {
        if (!live) return;
        if (e.message === '404') setMissing(true);
        else setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [channel]);

  const asset = release ? pick(release.assets, os) : undefined;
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
                className={channel === c ? styles.channelOn : styles.channel}
                onClick={() => setChannel(c)}>
                {c === 'stable' ? 'Stable' : 'Canary'}
              </button>
            ))}
          </div>

          <div className={styles.card}>
            {missing && (
              <p>
                There is no stable release yet. Try the <strong>Canary</strong> build, or watch the{' '}
                <Link href={RELEASES}>releases page</Link>.
              </p>
            )}
            {failed && (
              <p>
                Couldn&rsquo;t reach GitHub. Get it from the <Link href={RELEASES}>releases page</Link>.
              </p>
            )}
            {!failed && !missing && !release && <p className={styles.dim}>Looking up the latest build&hellip;</p>}
            {release && asset && (
              <>
                <a className={styles.button} href={asset.browser_download_url}>
                  Download {release.tag_name === 'canary' ? 'canary' : release.tag_name}
                </a>
                <p className={styles.dim}>
                  {asset.name} &middot; {mb(asset.size)}
                </p>
              </>
            )}
            {release && !asset && (
              <p>
                No {label} build in this release yet. See the <Link href={release.html_url}>release page</Link>.
              </p>
            )}
            {channel === 'canary' && (
              <p className={styles.dim}>Canary is the tip of develop and may be broken. Stable is the safe choice.</p>
            )}
            <p className={styles.dim}>
              <Link href={RELEASES}>All builds</Link>
            </p>
          </div>

          {os === 'windows' && (
            <section>
              <Heading as="h2">On Windows, use WSL</Heading>
              <p>
                {brand.desktop} runs inside Windows Subsystem for Linux. You need Windows 11 (it shows Linux apps in
                a normal window).
              </p>
              <ol>
                <li>
                  Open PowerShell as administrator and run <code>wsl --install</code>, then restart.
                </li>
                <li>Open the Ubuntu app.</li>
                <li>
                  Download the Linux file above into Ubuntu, make it executable, and start it:
                  <pre>
                    <code>chmod +x LaraKube*.AppImage{'\n'}./LaraKube*.AppImage</code>
                  </pre>
                </li>
              </ol>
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
              command-line tools with one click each. You only install Docker or Podman yourself.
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
