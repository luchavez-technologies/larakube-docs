import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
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

// The flagship (Hero) video is simply whichever one the playlist puts first —
// reorder the playlist in YouTube Studio to promote a new one, no code edit
// needed. Everything else is the "More episodes" library below.
const heroVideo: Video | undefined = videos[0];
const libraryVideos: Video[] = videos.slice(1);

const GITHUB = 'https://github.com/luchavez-technologies/larakube-cli';
const DISCORD = 'https://discord.gg/g2pFhpEh9G';
const SPONSOR = 'https://github.com/sponsors/luchavez-technologies';

const STEPS: { icon: IconName; title: string; body: string; app: string; to: string }[] = [
  { icon: 'laptop', title: 'Start locally', body: 'Scaffold a project and run it on a local cluster with hot reload.', app: 'Projects → New project', to: '/docs/onboarding/first-app' },
  { icon: 'cloud', title: 'Get a server', body: 'Provision and harden a server on the cloud you choose, or bring your own.', app: 'Servers → Create a server', to: '/docs/deployment/cloud-create' },
  { icon: 'users', title: 'Add your tools', body: `Install chat, a wiki, single sign-on or any of the ${toolCount} tools, with HTTPS included.`, app: 'Apps → Install', to: '/docs/architecture/cluster-tools-and-your-apps' },
  { icon: 'rocket', title: 'Ship it', body: 'Build the image, push it and roll it out. CI does the same on every merge.', app: 'Manual Deploy or CI/CD', to: '/docs/deployment/overview' },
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

function CopyInstall({ command, isCanary, className }: { command?: string; isCanary?: boolean; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [isWin, setIsWin] = useState(false);

  useEffect(() => {
    setIsWin(detectOs() === 'windows');
  }, []);

  const activeCommand = command ?? (
    isWin
      ? (isCanary ? winCanaryInstallCommand : winInstallCommand)
      : (isCanary ? canaryInstallCommand : installCommand)
  );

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

function SectionHeading({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className={styles.sectionHeading}>
      <Heading as="h2" id={id} className={styles.h2}>
        {title}
      </Heading>
      <p className={styles.lede}>{children}</p>
    </div>
  );
}

function Hero({ onPlay }: { onPlay: (video: Video) => void }) {
  // Fits one screen on desktop: copy + demo video side by side.
  return (
    <header className={clsx(styles.hero, styles.dark)}>
      <div className={clsx(styles.container, styles.heroMain)}>
        <div className={styles.heroGrid}>
          <div className={styles.heroText}>
            <span className={styles.pill}>
              <Icon name="check" size={14} className={styles.pillIcon} />
              Your server, your cloud account. Your apps keep running without LaraKube.
            </span>
            <Heading as="h1" className={styles.h1}>
              Your apps and your team’s tools, on servers you own.
            </Heading>
            <p className={styles.heroLede}>
              Use {brand.cloud} in your browser to install apps like n8n, Vaultwarden and Outline in your own cloud
              account. Or use {brand.desktop} to create a hardened server on DigitalOcean, Hetzner, Google Cloud or AWS,
              deploy the apps you build, and install {toolCount} self-hosted tools. It writes plain Kubernetes manifests
              into your repo, so nothing is locked in.
            </p>
            <div className={styles.heroActions}>
              <DownloadDropdown />
              <Link className={clsx(styles.button, styles.buttonGhost)} to="/docs/">
                <Icon name="book" size={18} />
                Read the docs
              </Link>
            </div>
            <p className={styles.heroNote}>
              Not sure which one? <Link to="#products">Compare Cloud, Desktop and the CLI</Link>.
            </p>
          </div>
          {heroVideo && (
            <div className={styles.heroMedia}>
              <HeroVideo video={heroVideo} onPlay={() => onPlay(heroVideo)} />
            </div>
          )}
        </div>
      </div>
      <div className={clsx(styles.container, styles.heroStrip)}>
        <HireMe />
      </div>
    </header>
  );
}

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

function Products() {
  return (
    <section className={clsx(styles.section, styles.surface)}>
      <div className={styles.container}>
        <SectionHeading id="products" title="Three ways to use LaraKube">
          All three install the same apps on a server in your own cloud account. Pick the one that fits how you work.
        </SectionHeading>
        <ul className={styles.products}>
          {PRODUCTS.map((product) => (
            <li key={product.name}>
              <Link to={product.to} className={styles.step}>
                <div className={styles.stepTop}>
                  <span className={styles.badge}><Icon name={product.icon} size={22} /></span>
                </div>
                <Heading as="h3" className={styles.h3}>{product.name}</Heading>
                <p>{product.body}</p>
                <div className={styles.stepCli}>
                  <span className={styles.stepCliLabel}>{product.where}</span>
                  <span className={styles.chip}>{product.cta}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={clsx(styles.section, styles.paper)}>
      <div className={styles.container}>
        <SectionHeading id="how-it-works" title="From your laptop to production in four steps">
          Each step is a few clicks in {brand.desktop}. What you test on your laptop is exactly what goes live.
        </SectionHeading>
        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Link to={step.to} className={styles.step}>
                <div className={styles.stepTop}>
                  <span className={styles.badge}><Icon name={step.icon} size={22} /></span>
                  <span className={styles.stepNumber}>{i + 1}</span>
                </div>
                <Heading as="h3" className={styles.h3}>{step.title}</Heading>
                <p>{step.body}</p>
                <div className={styles.stepCli}>
                  <span className={styles.stepCliLabel}>In {brand.desktop}</span>
                  <span className={styles.chip}>{step.app}</span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${videosPlaylistId}`;

function Videos({ onPlay }: { onPlay: (video: Video) => void }) {
  if (libraryVideos.length === 0) return null;

  return (
    <section className={clsx(styles.section, styles.surface)}>
      <div className={styles.container}>
        <SectionHeading id="demos" title="More episodes">
          Short episodes of {brand.desktop} installing real tools, start to finish.
        </SectionHeading>
        <VideoCarousel videos={libraryVideos} onPlay={onPlay} />
        <p className={styles.sectionLink}>
          <Link to={PLAYLIST_URL}>Watch the full series on YouTube</Link>
        </p>
      </div>
    </section>
  );
}

function Screenshots() {
  return (
    <section className={clsx(styles.section, styles.paper)}>
      <div className={styles.container}>
        <SectionHeading id="screenshots" title="Screenshots">
          A closer look at {brand.desktop}'s interface.
        </SectionHeading>
        <div className={styles.screenshotsFrame}>
          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className={clsx(styles.section, styles.surface)}>
      <div className={styles.container}>
        <SectionHeading id="cluster-tools" title={`${toolCount} tools your team would otherwise rent per seat`}>
          Each one is a mature open-source product. One click installs it with single sign-on, a certificate, DNS
          and backups already wired in.
        </SectionHeading>
        <div className={styles.toolGroups}>
          {toolGroups.map((group) => (
            <div key={group.name} className={styles.toolGroup}>
              <Heading as="h3" className={styles.h3}>{group.name}</Heading>
              <p className={styles.groupSummary}>{group.summary}</p>
              <ul>
                {group.tools.map((tool) => (
                  <li key={tool.command} className={styles.tool}>
                    <span className={clsx(styles.badge, styles.badgeSmall)}><Icon name={tool.icon} size={18} /></span>
                    <span>
                      <strong>{tool.name}</strong>
                      <small>{tool.product}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.toolNote}>
          <Icon name="screen" size={18} />
          <span>Every tool installs from the Apps page in {brand.desktop}.</span>
          <Link to="/docs/architecture/cluster-tools-and-your-apps">How Cluster Tools work</Link>
        </p>
        <div className={styles.brands}>
          <p className={styles.brandsLabel}>Built on open-source projects you may already know</p>
          <ul className={styles.brandList}>
            {brands.map((brand) => (
              <li key={brand.slug}>
                <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true" focusable="false">
                  <path d={brand.path} />
                </svg>
                {brand.name}
              </li>
            ))}
            <li className={styles.brandMore}>and {toolCount - brands.length} more</li>
          </ul>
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
        <ThemedImage sources={{ light, dark }} alt="" width={24} height={24} />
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
    <section className={clsx(styles.section, styles.paper)}>
      <div className={styles.container}>
        <SectionHeading id="your-apps" title="Your own apps run beside them">
          Laravel is where LaraKube started. {deployableFrameworks.length} frameworks deploy all the way to
          production today, and {scaffoldFrameworks.length} more can be scaffolded.
        </SectionHeading>
        <div className={styles.frameworkRow}>
          <Heading as="h3" className={styles.rowLabel}>Deploys to production</Heading>
          <ul className={styles.frameworks}>
            {deployableFrameworks.map((f) => <FrameworkChip key={f.name} framework={f} />)}
          </ul>
        </div>
        <div className={styles.frameworkRow}>
          <Heading as="h3" className={styles.rowLabel}>Scaffolds today, deployment in progress</Heading>
          <ul className={styles.frameworks}>
            {scaffoldFrameworks.map((f) => <FrameworkChip key={f.name} framework={f} muted />)}
          </ul>
        </div>
        <div className={styles.drivers}>
          <p className={styles.driversLede}>
            Each app gets its own database, cache, search and object storage, on your laptop and in production.
          </p>
          <div className={styles.driverGroups}>
            {driverGroups.map((group) => (
              <div key={group.name}>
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
          <p className={styles.driversFoot}>
            Supported drivers vary by framework. <Link to="/docs/databases/overview">Databases and services</Link>
          </p>
        </div>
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
    <section className={clsx(styles.section, styles.surface)}>
      <div className={styles.container}>
        <SectionHeading id="clouds" title="Pick a cloud. Start with one server.">
          A single hardened server runs everything above. {brand.desktop} and the {brand.cli} create one on any of
          these clouds, and {brand.cloud} works with Google Cloud and DigitalOcean today. When you outgrow it, move to
          managed Kubernetes with the same blueprint.
        </SectionHeading>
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
                    <span className={clsx(styles.badge, styles.badgeTiny)}>
                      {cloud.logo ? <CloudLogo logo={cloud.logo} darkLogo={cloud.darkLogo} /> : <Icon name="server" size={16} />}
                    </span>
                    {cloud.name}
                  </th>
                  <td>{cloud.server}</td>
                  <td>{cloud.managed === '—' ? <span className={styles.none}>Not offered</span> : cloud.managed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sectionLink}>
          <Link to="/docs/deployment/cloud-create">Provisioning with cloud:create</Link>
        </p>
      </div>
    </section>
  );
}

function BuiltIn() {
  return (
    <section className={clsx(styles.section, styles.paper, styles.dark)}>
      <div className={styles.container}>
        <SectionHeading id="built-in" title="The parts people forget until 2 a.m.">
          Security, certificates, backups and access control come with the server, not as a weekend project later.
        </SectionHeading>
        <ul className={styles.capabilities}>
          {builtIn.map((cap) => (
            <li key={cap.command} className={styles.capability}>
              <span className={styles.badge}><Icon name={cap.icon} size={22} /></span>
              <div>
                <Heading as="h3" className={styles.h3}>{cap.title}</Heading>
                <p>{cap.body}</p>
                <code className={styles.chip}>{cap.command}</code>
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.sectionLink}>
          <Link to="/docs/security/overview">Read the security overview</Link>
        </p>
      </div>
    </section>
  );
}

function GetStarted() {
  return (
    <section className={clsx(styles.section, styles.surface, styles.cta)}>
      <div className={clsx(styles.container, styles.ctaInner)}>
        <span className={clsx(styles.badge, styles.badgeLarge)}><Icon name="screen" size={32} /></span>
        <Heading as="h2" id="get-started" className={styles.h2}>Install it and ship something today</Heading>
        <p className={styles.lede}>
          {brand.desktop} is free, open source, and runs on macOS, Windows and Linux. No account or sign-up needed.
          Rather work in your browser? <Link to="/docs/cloud/overview">{brand.cloud}</Link> needs no download.
        </p>
        <div className={styles.ctaDownload}>
          <DownloadDropdown />
        </div>
        <details className={styles.cliDetails}>
          <summary>Advanced: install the command-line tool only</summary>
          <p className={styles.canaryNote}>
            <span>
              {brand.desktop} already includes {brand.cli}, so most people never need this. The app is the
              recommended way to use LaraKube.
            </span>
          </p>
          <CopyInstall className={styles.installCentered} />
        <div className={styles.canary}>
          <p className={styles.canaryNote}>
            <Icon name="bug" size={18} />
            <span>
              <strong>Help test what ships next.</strong> The canary channel is the tip of <code>develop</code>,
              rebuilt on every push. It replaces your stable install, so keep it for a spare machine or a project you
              can afford to break — then <Link to={`${GITHUB}/issues`}>tell us what broke</Link>.
            </span>
          </p>
          <CopyInstall isCanary className={clsx(styles.installCentered, styles.installGhost)} />
        </div>
        </details>
        <ul className={styles.ctaLinks}>
          <li><Link to={GITHUB}><Icon name="github" size={18} />Star on GitHub</Link></li>
          <li><Link to={SPONSOR}><Icon name="heart" size={18} />Sponsor the project</Link></li>
          <li><Link to={DISCORD}><Icon name="chat" size={18} />Join the Discord</Link></li>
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
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap"
        />
      </Head>
      <div className={styles.landing}>
        <Hero onPlay={setActiveVideo} />
        <main>
          <Products />
          <Steps />
          <Videos onPlay={setActiveVideo} />
          <Tools />
          <Frameworks />
          <Clouds />
          <Screenshots />
          <BuiltIn />
          <GetStarted />
        </main>
      </div>
      <VideoLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
    </Layout>
  );
}
