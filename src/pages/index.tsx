import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';
import { brand } from '../brand';
import HeroCarousel from '../components/Landing/HeroCarousel';
import HeroVideo from '../components/Landing/HeroVideo';
import VideoCarousel from '../components/Landing/VideoCarousel';
import VideoLightbox from '../components/Landing/VideoLightbox';
import DownloadDropdown from '../components/Landing/DownloadDropdown';
import HireMe from '../components/Landing/HireMe';
import Icon from '../components/Landing/Icon';
import type { IconName } from '../components/Landing/icons';
import { brands } from '../components/Landing/brands';
import {
  toolGroups,
  toolCount,
  deployableFrameworks,
  scaffoldFrameworks,
  driverGroups,
  clouds,
  builtIn,
  installCommand,
  canaryInstallCommand,
  winInstallCommand,
  winCanaryInstallCommand,
  videos,
  videosPlaylistId,
  type Framework,
  type Driver,
  type Video,
} from '../components/Landing/data';

/*
 * Laid out after LaraKube Cloud's landing page (larakube-cloud resources/js/pages/welcome.tsx):
 * a centred hero over a drifting wall of logos, left-aligned sections split by hairlines,
 * numbered steps under a dark rule, and one dark call-to-action block at the end. Red is kept
 * for the main action and a few highlights; green marks the safety promises.
 */

// The flagship video is whichever one the playlist puts first; the rest are the library below.
const heroVideo: Video | undefined = videos[0];
const libraryVideos: Video[] = videos.slice(1);

const GITHUB = 'https://github.com/luchavez-technologies/larakube-cli';
const DISCORD = 'https://discord.gg/g2pFhpEh9G';
const SPONSOR = 'https://github.com/sponsors/luchavez-technologies';
const CLOUD_URL = 'https://cloud.larakube.app';
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${videosPlaylistId}`;

const STEPS: { title: string; body: string; app: string; to: string }[] = [
  { title: 'Start locally.', body: 'Scaffold a project and run it on a local cluster with hot reload.', app: 'Projects → New project', to: '/docs/onboarding/first-app' },
  { title: 'Get a server.', body: 'Provision and harden a server on the cloud you choose, or bring your own.', app: 'Servers → Create a server', to: '/docs/deployment/cloud-create' },
  { title: 'Add your tools.', body: `Install chat, a wiki, single sign-on or any of the ${toolCount} tools, with HTTPS included.`, app: 'Apps → Install', to: '/docs/architecture/cluster-tools-and-your-apps' },
  { title: 'Ship it.', body: 'Build the image, push it and roll it out. CI does the same on every merge.', app: 'Manual Deploy or CI/CD', to: '/docs/deployment/journey' },
];

const PRODUCTS: { icon: IconName; name: string; where: string; body: string; cta: string; to: string }[] = [
  {
    icon: 'cloud',
    name: brand.cloud,
    where: 'In your browser',
    body: 'Connect your Google Cloud or DigitalOcean account, pick a server and install apps like n8n, Vaultwarden and Outline. Nothing to download.',
    cta: 'What is LaraKube Cloud',
    to: '/docs/cloud/overview',
  },
  {
    icon: 'screen',
    name: brand.desktop,
    where: 'On macOS, Windows or Linux',
    body: 'Create servers on DigitalOcean, Hetzner, Google Cloud or AWS, install the same apps, and build and deploy your own projects. Free and open source.',
    cta: 'Get started with Desktop',
    to: '/docs/desktop/get-started',
  },
  {
    icon: 'terminal',
    name: brand.cli,
    where: 'In your terminal and CI',
    body: 'Scaffold, run and deploy your apps from the command line, and automate it in CI. Desktop already includes it.',
    cta: 'Introduction to the CLI',
    to: '/docs/cli/introduction',
  },
];

function detectOs(): 'windows' | 'mac' | 'linux' {
  if (typeof navigator === 'undefined') return 'linux';
  const forced = new URLSearchParams(window.location.search).get('os');
  if (forced === 'windows' || forced === 'linux' || forced === 'mac') return forced;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('mac')) return 'mac';
  return 'linux';
}

function CopyInstall({ isCanary, className }: { isCanary?: boolean; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [isWin, setIsWin] = useState(false);

  useEffect(() => {
    setIsWin(detectOs() === 'windows');
  }, []);

  const activeCommand = isWin
    ? (isCanary ? winCanaryInstallCommand : winInstallCommand)
    : (isCanary ? canaryInstallCommand : installCommand);

  const copy = () => {
    navigator.clipboard.writeText(activeCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" className={clsx(styles.install, className)} onClick={copy}>
      <span className={styles.prompt} aria-hidden="true">{isWin ? '>' : '$'}</span>
      <code>{activeCommand}</code>
      <span className={styles.installAction}>
        <Icon name={copied ? 'check' : 'copy'} size={18} />
        <span className={styles.srOnly}>{copied ? 'Copied' : 'Copy install command'}</span>
      </span>
    </button>
  );
}

function SectionHeading({ id, title, children }: { id: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className={styles.sectionHeading}>
      <Heading as="h2" id={id} className={styles.h2}>
        {title}
      </Heading>
      {children ? <p className={styles.lede}>{children}</p> : null}
    </div>
  );
}

function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className={styles.textLink}>
      {children}
      <Icon name="arrowRight" size={16} />
    </Link>
  );
}

/** One endlessly drifting row of logos. The track holds the row twice so the loop has no seam. */
function LogoRow({ offset, reverse, seconds }: { offset: number; reverse: boolean; seconds: number }) {
  const n = offset % brands.length;
  const row = [...brands.slice(n), ...brands.slice(0, n)];

  return (
    <div className={styles.logoRow}>
      <div
        className={clsx(styles.logoTrack, reverse && styles.logoTrackReverse)}
        style={{ '--duration': `${seconds}s` } as React.CSSProperties}>
        {[...row, ...row].map((b, i) => (
          <span key={`${b.slug}-${i}`} className={styles.logoTile}>
            <svg viewBox="0 0 24 24" width={26} height={26} fill="currentColor" focusable="false">
              <path d={b.path} />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The tools LaraKube installs, drifting behind the hero copy and cleared out in the middle so the words read. */
function LogoWall() {
  if (brands.length === 0) return null;
  const step = Math.max(1, Math.floor(brands.length / 4));

  return (
    <div className={styles.logoWall} aria-hidden="true">
      {[0, 1, 2, 3].map((row) => (
        <LogoRow key={row} offset={row * step} reverse={row % 2 === 1} seconds={70 + row * 12} />
      ))}
    </div>
  );
}

function Hero({ onPlay }: { onPlay: (video: Video) => void }) {
  return (
    <header className={styles.hero}>
      <LogoWall />
      <div className={clsx(styles.container, styles.heroInner)}>
        <Link to="/docs/cloud/overview" className={styles.pill}>
          <span className={styles.pillBadge}>New</span>
          {brand.cloud}: install apps in your own cloud, from your browser
          <Icon name="arrowRight" size={12} />
        </Link>

        <Heading as="h1" className={styles.h1}>
          Your apps and your team’s tools, on <span className={styles.accent}>servers you own</span>.
        </Heading>

        <p className={styles.heroLede}>
          Install open-source tools like n8n, Vaultwarden and Outline, and deploy the apps you build, on a hardened
          server in your own cloud account. LaraKube writes plain Kubernetes manifests into your repo, so nothing is
          locked in.
        </p>

        <div className={styles.heroActions}>
          <DownloadDropdown />
          <Link className={styles.buttonSecondary} to="/docs/">
            <Icon name="book" size={18} />
            Read the docs
          </Link>
        </div>

        <p className={styles.heroNote}>
          {brand.desktop} is free on <strong>macOS</strong>, <strong>Windows</strong> and <strong>Linux</strong>.
          Rather stay in the browser? <Link to={CLOUD_URL}>Try {brand.cloud}</Link>.
        </p>

        {heroVideo && (
          <figure className={styles.heroMedia}>
            <div className={styles.window}>
              <div className={styles.windowBar} aria-hidden="true">
                <span className={styles.windowDots}>
                  <span />
                  <span />
                  <span />
                </span>
                <span className={styles.windowTitle}>{brand.desktop}</span>
              </div>
              <HeroVideo video={heroVideo} onPlay={() => onPlay(heroVideo)} />
            </div>
            <figcaption className={styles.caption}>{heroVideo.title}</figcaption>
          </figure>
        )}
      </div>
      <div className={clsx(styles.container, styles.heroStrip)}>
        <HireMe />
      </div>
    </header>
  );
}

function Products() {
  return (
    <section className={clsx(styles.section, styles.card, styles.ruledTop)}>
      <div className={styles.container}>
        <SectionHeading id="products" title="Three ways to use LaraKube.">
          All three install the same apps on a server in your own cloud account. Pick the one that fits how you work.
        </SectionHeading>
        <ul className={styles.columns}>
          {PRODUCTS.map((product) => (
            <li key={product.name} className={styles.column}>
              <span className={styles.iconTile}><Icon name={product.icon} size={20} /></span>
              <Heading as="h3" className={styles.h3}>{product.name}</Heading>
              <p className={styles.where}>{product.where}</p>
              <p className={styles.body}>{product.body}</p>
              <TextLink to={product.to}>{product.cta}</TextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionHeading id="how-it-works" title="From your laptop to production in four steps.">
          Each step is a few clicks in {brand.desktop}. What you test on your laptop is exactly what goes live.
        </SectionHeading>
        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} className={styles.stepRule}>
              <span className={styles.stepNumber}>{i + 1}</span>
              <Heading as="h3" className={styles.stepTitle}>
                <Link to={step.to}>{step.title}</Link>
              </Heading>
              <p className={styles.body}>{step.body}</p>
              <p className={styles.stepApp}>
                <span>In {brand.desktop}</span>
                <code>{step.app}</code>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className={clsx(styles.section, styles.card, styles.ruledTop)}>
      <div className={styles.container}>
        <SectionHeading id="cluster-tools" title={<>Keep the tools. Drop the <span className={styles.accent}>per-seat</span> bills.</>}>
          {toolCount} mature open-source tools your team would otherwise rent per seat. One click installs each one with
          single sign-on, a certificate, DNS and backups already wired in.
        </SectionHeading>
        <div className={styles.toolGroups}>
          {toolGroups.map((group) => (
            <div key={group.name}>
              <Heading as="h3" className={styles.groupTitle}>{group.name}</Heading>
              <p className={styles.groupSummary}>{group.summary}</p>
              <ul className={styles.toolList}>
                {group.tools.map((tool) => (
                  <li key={tool.command} className={styles.tool}>
                    <span className={clsx(styles.iconTile, styles.iconTileSmall)}><Icon name={tool.icon} size={16} /></span>
                    <span className={styles.toolText}>
                      <strong>{tool.product}</strong>
                      <small>{tool.name}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.brandStrip}>
          <p>Built on open-source projects you may already know</p>
          <ul className={styles.brandList}>
            {brands.map((b) => (
              <li key={b.slug}>
                <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true" focusable="false">
                  <path d={b.path} />
                </svg>
                {b.name}
              </li>
            ))}
            <li className={styles.brandMore}>and {toolCount - brands.length} more</li>
          </ul>
        </div>
        <div className={styles.actionsRow}>
          <Link className={styles.buttonInk} to="/docs/architecture/cluster-tools-and-your-apps">
            How Cluster Tools work
            <Icon name="arrowRight" size={16} />
          </Link>
          <Link className={styles.buttonSecondarySmall} to={CLOUD_URL}>
            <Icon name="cloud" size={16} />
            Browse the apps in {brand.cloud}
          </Link>
        </div>
      </div>
    </section>
  );
}

function FrameworkChip({ framework, muted }: { framework: Framework; muted?: boolean }) {
  const light = useBaseUrl(framework.icon);
  const dark = useBaseUrl(framework.darkIcon ?? framework.icon);

  return (
    <li>
      <Link to={framework.to} className={clsx(styles.framework, muted && styles.frameworkMuted)}>
        <ThemedImage sources={{ light, dark }} alt="" width={22} height={22} />
        {framework.name}
      </Link>
    </li>
  );
}

/** Any logo file, drawn as a single-colour silhouette so every driver matches. */
function DriverLogo({ driver }: { driver: Driver }) {
  const url = useBaseUrl(driver.logo ?? '/');

  if (!driver.logo) {
    return <Icon name="database" size={18} className={styles.driverFallback} />;
  }

  return <span className={styles.driverLogo} style={{ '--logo': `url("${url}")` } as React.CSSProperties} aria-hidden="true" />;
}

function Frameworks() {
  return (
    <section className={clsx(styles.section, styles.ruledTop)}>
      <div className={styles.container}>
        <SectionHeading id="your-apps" title="Your own apps run beside them.">
          Laravel is where LaraKube started. {deployableFrameworks.length} frameworks deploy all the way to production
          today, and {scaffoldFrameworks.length} more can be scaffolded.
        </SectionHeading>
        <div className={styles.frameworkRows}>
          <div>
            <Heading as="h3" className={styles.rowLabel}>Deploys to production</Heading>
            <ul className={styles.frameworks}>
              {deployableFrameworks.map((f) => <FrameworkChip key={f.name} framework={f} />)}
            </ul>
          </div>
          <div>
            <Heading as="h3" className={styles.rowLabel}>Scaffolds today, deployment in progress</Heading>
            <ul className={styles.frameworks}>
              {scaffoldFrameworks.map((f) => <FrameworkChip key={f.name} framework={f} muted />)}
            </ul>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.panelLede}>
            Each app gets its own database, cache, search and object storage, on your laptop and in production.
          </p>
          <div className={styles.driverGroups}>
            {driverGroups.map((group) => (
              <div key={group.name} className={styles.driverGroup}>
                <Heading as="h3" className={styles.rowLabel}>
                  {group.name}
                  {group.note && <span className={styles.driverNote}> · {group.note}</span>}
                </Heading>
                <ul className={styles.driverList}>
                  {group.drivers.map((driver) => (
                    <li key={driver.name}>
                      <DriverLogo driver={driver} />
                      {driver.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className={styles.footnote}>
          Supported drivers vary by framework.
          <TextLink to="/docs/databases/overview">Databases and services</TextLink>
        </p>
      </div>
    </section>
  );
}

function CloudLogo({ logo, darkLogo }: { logo: string; darkLogo?: string }) {
  const light = useBaseUrl(logo);
  const dark = useBaseUrl(darkLogo ?? logo);

  return <ThemedImage sources={{ light, dark }} alt="" width={18} height={18} />;
}

function Clouds() {
  return (
    <section className={clsx(styles.section, styles.card, styles.ruledTop)}>
      <div className={clsx(styles.container, styles.split)}>
        <div>
          <SectionHeading id="clouds" title="Pick a cloud. Start with one server.">
            A single hardened server runs everything above. {brand.desktop} and the {brand.cli} create one on any of
            these clouds, and {brand.cloud} works with Google Cloud and DigitalOcean today. When you outgrow it, move
            to managed Kubernetes with the same blueprint.
          </SectionHeading>
          <TextLink to="/docs/deployment/cloud-create">Provisioning with cloud:create</TextLink>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.cloudTable}>
            <thead>
              <tr>
                <th scope="col">Provider</th>
                <th scope="col">Single server (k3s)</th>
                <th scope="col">Managed Kubernetes</th>
              </tr>
            </thead>
            <tbody>
              {clouds.map((cloud) => (
                <tr key={cloud.name}>
                  <th scope="row">
                    <span className={styles.provider}>
                      <span className={clsx(styles.iconTile, styles.iconTileTiny)}>
                        {cloud.logo ? <CloudLogo logo={cloud.logo} darkLogo={cloud.darkLogo} /> : <Icon name="server" size={14} />}
                      </span>
                      {cloud.name}
                    </span>
                  </th>
                  <td>{cloud.server}</td>
                  <td>{cloud.managed === '—' ? <span className={styles.none}>Not offered</span> : cloud.managed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function BuiltIn() {
  return (
    <section className={clsx(styles.section, styles.ruledTop)}>
      <div className={styles.container}>
        <SectionHeading id="built-in" title="The parts people forget until 2 a.m.">
          Security, certificates, backups and access control come with the server, not as a weekend project later.
        </SectionHeading>
        <ul className={styles.promises}>
          {builtIn.map((cap) => (
            <li key={cap.command} className={styles.promise}>
              <Icon name={cap.icon} size={20} className={styles.trustIcon} />
              <div>
                <Heading as="h3" className={styles.promiseTitle}>{cap.title}</Heading>
                <p className={styles.body}>{cap.body}</p>
                <code className={styles.command}>{cap.command}</code>
              </div>
            </li>
          ))}
        </ul>
        <TextLink to="/docs/security/overview">Read the security overview</TextLink>
      </div>
    </section>
  );
}

function SeeIt({ onPlay }: { onPlay: (video: Video) => void }) {
  return (
    <section className={clsx(styles.section, styles.card, styles.ruledTop)}>
      <div className={styles.container}>
        <SectionHeading id="demos" title="Watch it work, start to finish.">
          Short episodes of {brand.desktop} installing real tools, and a closer look at its screens.
        </SectionHeading>
        {libraryVideos.length > 0 && (
          <div className={styles.media}>
            <VideoCarousel videos={libraryVideos} onPlay={onPlay} />
            <TextLink to={PLAYLIST_URL}>Watch the full series on YouTube</TextLink>
          </div>
        )}
        <div className={clsx(styles.media, styles.screenshots)} id="screenshots">
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}

function GetStarted() {
  return (
    <section className={styles.closing}>
      <div className={styles.container}>
        <div className={styles.ctaBlock}>
          <Heading as="h2" id="get-started" className={styles.ctaTitle}>
            Install it and ship something today.
          </Heading>
          <p className={styles.ctaLede}>
            {brand.desktop} is free, open source, and runs on macOS, Windows and Linux. No account or sign-up needed.
          </p>
          <div className={styles.ctaActions}>
            <DownloadDropdown />
            <Link className={styles.buttonOnInk} to={CLOUD_URL}>
              <Icon name="cloud" size={18} />
              Or try {brand.cloud}
            </Link>
          </div>
        </div>

        <details className={styles.cliDetails}>
          <summary>
            Advanced: install the command-line tool only
            <Icon name="chevronDown" size={16} className={styles.summaryIcon} />
          </summary>
          <p className={styles.detailsNote}>
            {brand.desktop} already includes {brand.cli}, so most people never need this. The app is the recommended
            way to use LaraKube.
          </p>
          <CopyInstall />
          <p className={styles.detailsNote}>
            <Icon name="bug" size={16} />
            <span>
              <strong>Help test what ships next.</strong> The canary channel is the tip of <code>develop</code>, rebuilt
              on every push. It replaces your stable install, so keep it for a spare machine or a project you can afford
              to break, then <Link to={`${GITHUB}/issues`}>tell us what broke</Link>.
            </span>
          </p>
          <CopyInstall isCanary className={styles.installGhost} />
        </details>

        <ul className={styles.communityLinks}>
          <li><Link to={GITHUB}><Icon name="github" size={16} />Star on GitHub</Link></li>
          <li><Link to={SPONSOR}><Icon name="heart" size={16} />Sponsor the project</Link></li>
          <li><Link to={DISCORD}><Icon name="chat" size={16} />Join the Discord</Link></li>
        </ul>
      </div>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  return (
    <Layout
      title="Your apps and your team's tools, on servers you own"
      description={`LaraKube puts your team's tools and your own apps on servers you own. Use ${brand.cloud} in your browser, or ${brand.desktop} to create a hardened server on DigitalOcean, Hetzner, Google Cloud or AWS and install ${toolCount} self-hosted tools.`}>
      <div className={styles.landing}>
        <Hero onPlay={setActiveVideo} />
        <main>
          <Products />
          <Steps />
          <Tools />
          <Frameworks />
          <Clouds />
          <BuiltIn />
          <SeeIt onPlay={setActiveVideo} />
          <GetStarted />
        </main>
      </div>
      <VideoLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
    </Layout>
  );
}
