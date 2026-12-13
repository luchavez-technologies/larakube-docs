import type { IconName } from './icons';
import { generatedVideos } from './videos.generated';

export type Tool = {
  command: string;
  name: string;
  product: string;
  icon: IconName;
};

export type ToolGroup = {
  name: string;
  summary: string;
  tools: Tool[];
};

/** Every ClusterTool case, grouped by the job it does for a team. */
export const toolGroups: ToolGroup[] = [
  {
    name: 'Talk',
    summary: 'Chat, calls and email on your own domain',
    tools: [
      { command: 'tool:init --tool=matrix', name: 'Team chat', product: 'Matrix', icon: 'chat' },
      { command: 'tool:init --tool=livekit', name: 'Video meetings', product: 'LiveKit', icon: 'video' },
      { command: 'tool:init --tool=stalwart', name: 'Mail server', product: 'Stalwart', icon: 'mail' },
      { command: 'tool:init --tool=bulwark', name: 'Webmail', product: 'Bulwark', icon: 'inbox' },
      { command: 'tool:init --tool=sendrec', name: 'Screen recording', product: 'Sendrec', icon: 'screen' },
    ],
  },
  {
    name: 'Work',
    summary: 'Where the team writes, plans and stores files',
    tools: [
      { command: 'tool:init --tool=outline', name: 'Wiki', product: 'Outline', icon: 'book' },
      { command: 'tool:init --tool=planka', name: 'Project boards', product: 'Planka', icon: 'kanban' },
      { command: 'tool:init --tool=ocis', name: 'File drive', product: 'oCIS', icon: 'cloud' },
      { command: 'tool:init --tool=teable', name: 'Spreadsheet database', product: 'Teable', icon: 'sheet' },
      { command: 'tool:init --tool=penpot', name: 'Design', product: 'Penpot', icon: 'pen' },
      { command: 'tool:init --tool=resume', name: 'Resume builder', product: 'Reactive Resume', icon: 'file' },
    ],
  },
  {
    name: 'Sell',
    summary: 'Customers, contracts and the numbers behind them',
    tools: [
      { command: 'tool:init --tool=twenty', name: 'CRM', product: 'Twenty', icon: 'users' },
      { command: 'tool:init --tool=chatwoot', name: 'Customer support', product: 'Chatwoot', icon: 'buoy' },
      { command: 'tool:init --tool=documenso', name: 'Document signing', product: 'Documenso', icon: 'sign' },
      { command: 'tool:init --tool=kutt', name: 'Short links', product: 'Kutt', icon: 'link' },
      { command: 'tool:init --tool=umami', name: 'Web analytics', product: 'Umami', icon: 'bars' },
      { command: 'tool:init --tool=metabase', name: 'Business intelligence', product: 'Metabase', icon: 'pie' },
    ],
  },
  {
    name: 'Secure',
    summary: 'One login, shared secrets and a private network',
    tools: [
      { command: 'tool:init --tool=zitadel', name: 'Single sign-on', product: 'Zitadel', icon: 'key' },
      { command: 'tool:init --tool=vaultwarden', name: 'Password manager', product: 'Vaultwarden', icon: 'lock' },
      { command: 'tool:init --tool=openbao', name: 'Secrets manager', product: 'OpenBao', icon: 'shield' },
      { command: 'tool:init --tool=netbird', name: 'Zero-trust VPN', product: 'NetBird', icon: 'network' },
      { command: 'tool:init --tool=yopass', name: 'Secure paste', product: 'Yopass', icon: 'flame' },
    ],
  },
  {
    name: 'Build & run',
    summary: 'Ship code and keep it healthy',
    tools: [
      { command: 'tool:init --tool=forgejo', name: 'Git & CI/CD', product: 'Forgejo', icon: 'git' },
      { command: 'tool:init --tool=glitchtip', name: 'Error tracking', product: 'GlitchTip', icon: 'bug' },
      { command: 'tool:init --tool=kuma', name: 'Status pages', product: 'Uptime Kuma', icon: 'pulse' },
      { command: 'tool:init --tool=grafana', name: 'Monitoring', product: 'Grafana, Loki, Prometheus', icon: 'chart' },
      { command: 'tool:init --tool=n8n', name: 'Automation', product: 'n8n or Windmill', icon: 'zap' },
      { command: 'tool:init --tool=directus', name: 'Backend & CMS', product: 'PocketBase or Directus', icon: 'database' },
      { command: 'tool:init --tool=external-dns', name: 'DNS automation', product: 'ExternalDNS + Cloudflare', icon: 'globe' },
      { command: 'tool:init --tool=headlamp', name: 'Cluster dashboard', product: 'Headlamp', icon: 'dashboard' },
    ],
  },
];

export const toolCount = toolGroups.reduce((n, g) => n + g.tools.length, 0);

export type Framework = { name: string; icon: string; darkIcon?: string; to: string };

/** AppFramework::isDeployable() — these go all the way to a cloud deploy. */
export const deployableFrameworks: Framework[] = [
  { name: 'Laravel', icon: '/icons/laravel.svg', to: '/docs/frameworks/laravel' },
  { name: 'Laravel Go', icon: '/icons/laravel.svg', to: '/docs/frameworks/laravel-go' },
  { name: 'Laravel Rust', icon: '/icons/rust.svg', darkIcon: '/icons/rust-dark.svg', to: '/docs/frameworks/laravel-rust' },
  { name: 'Statamic', icon: '/icons/statamic.svg', to: '/docs/frameworks/statamic' },
  { name: 'WordPress', icon: '/icons/wordpress.svg', to: '/docs/frameworks/wordpress' },
  { name: 'Next.js', icon: '/icons/nextjs.svg', darkIcon: '/icons/nextjs-dark.svg', to: '/docs/frameworks/nextjs' },
  { name: 'Astro', icon: '/icons/astro.svg', to: '/docs/frameworks/astro' },
  { name: 'Vite', icon: '/icons/vite.svg', to: '/docs/frameworks/vite' },
  { name: 'Docusaurus', icon: '/icons/docusaurus.svg', to: '/docs/frameworks/docusaurus' },
];

/** Scaffolded by their `:new` command; no production image or deploy path yet. */
export const scaffoldFrameworks: Framework[] = [
  { name: 'NestJS', icon: '/icons/nestjs.svg', to: '/docs/frameworks/nestjs' },
  { name: 'AdonisJS', icon: '/icons/adonisjs.svg', to: '/docs/frameworks/adonisjs' },
  { name: 'Django', icon: '/icons/django.svg', darkIcon: '/icons/django-dark.svg', to: '/docs/frameworks/django' },
  { name: 'FastAPI', icon: '/icons/fastapi.svg', to: '/docs/frameworks/fastapi' },
  { name: 'Spring Boot', icon: '/icons/springboot.svg', to: '/docs/frameworks/springboot' },
  { name: '.NET', icon: '/icons/dotnet.svg', to: '/docs/frameworks/dotnet' },
];

/** Logos are Simple Icons (CC0) in each brand's colour; a missing `logo` falls back to a server icon. */
export type Driver = { name: string; logo?: string };
export type DriverGroup = { name: string; note?: string; drivers: Driver[] };

/** DatabaseDriver, CacheDriver, SearchDriver and StorageDriver. Not every framework supports every driver. */
export const driverGroups: DriverGroup[] = [
  {
    name: 'Database',
    drivers: [
      { name: 'PostgreSQL', logo: '/icons/postgres.svg' },
      { name: 'MySQL', logo: '/icons/mysql.svg' },
      { name: 'MariaDB', logo: '/icons/mariadb.svg' },
      { name: 'MongoDB', logo: '/icons/mongodb.svg' },
      { name: 'SQLite', logo: '/icons/sqlite.svg' },
    ],
  },
  {
    name: 'Cache',
    note: 'or your database',
    drivers: [
      { name: 'Valkey' },
      { name: 'Memcached', logo: '/icons/memcached.svg' },
    ],
  },
  {
    name: 'Search',
    note: 'or your database',
    drivers: [
      { name: 'Meilisearch', logo: '/icons/meilisearch.svg' },
      { name: 'Typesense', logo: '/icons/typesense.svg' },
    ],
  },
  {
    name: 'Object storage',
    drivers: [
      { name: 'SeaweedFS', logo: '/icons/seaweedfs.svg' },
      { name: 'MinIO', logo: '/icons/minio.svg' },
      { name: 'Garage', logo: '/icons/garage.svg' },
    ],
  },
];

export type Cloud = { name: string; server: string; managed: string; logo?: string; darkLogo?: string };

/** CloudProvider + `cloud:init` for a server you already have. */
export const clouds: Cloud[] = [
  { name: 'DigitalOcean', server: 'Droplet', managed: 'DOKS', logo: '/icons/digitalocean.svg' },
  { name: 'Hetzner Cloud', server: 'Cloud server', managed: '—', logo: '/icons/hetzner.svg' },
  { name: 'Google Cloud', server: 'Compute Engine VM', managed: 'GKE', logo: '/icons/googlecloud.svg' },
  { name: 'Amazon Web Services', server: 'EC2 instance', managed: 'EKS', logo: '/icons/aws.svg', darkLogo: '/icons/aws-dark.svg' },
  { name: 'A server you already have', server: 'Any fresh VPS, over SSH', managed: '—' },
];

export type Capability = { title: string; body: string; command: string; icon: IconName };

export const builtIn: Capability[] = [
  { title: 'Hardened on day one', body: 'UFW firewall, fail2ban and key-only SSH, safe to re-apply any time.', command: 'cloud:harden', icon: 'shieldCheck' },
  { title: 'HTTPS everywhere', body: "Let's Encrypt certificates, renewed through Cloudflare DNS so proxied hosts keep working.", command: 'tls:init', icon: 'lock' },
  { title: 'DNS that follows you', body: 'Records are created and cleaned up for every host you deploy.', command: 'tool:init --tool=external-dns', icon: 'globe' },
  { title: 'Off-site, encrypted backups', body: 'Nightly backups to any S3-compatible bucket, with a restore command you can rehearse.', command: 'backup:init', icon: 'archive' },
  { title: 'Snapshots and rollback', body: 'Snapshot a volume before a risky change, and roll back if it goes wrong.', command: 'snapshot:create', icon: 'history' },
  { title: 'Scales under load', body: 'Pod autoscaling for web and worker processes.', command: 'autoscale', icon: 'scale' },
  { title: 'Scoped team access', body: 'Give a teammate their own kubeconfig, scoped to one environment and role.', command: 'cluster:grant', icon: 'userPlus' },
  { title: 'Air-gapped installs', body: 'Bundle images and manifests into one archive for servers with no internet.', command: 'bundle:build', icon: 'package' },
  { title: 'Works with AI agents', body: "Connect your coding agent to LaraKube Desktop's MCP server so it can inspect and operate the project.", command: 'Settings → AI & MCP', icon: 'bot' },
];

export type Video = { title: string; youtubeId: string };

/**
 * Demo clips from the LaraKube Desktop YouTube series. `generatedVideos` is
 * fetched live from the playlist by fetch-videos.js (run before `start`/
 * `build` — see package.json) so a re-recorded or unlisted episode never
 * goes stale here; `fallbackVideos` only covers a fetch failure or a clean
 * checkout before that script has run once.
 */
export const videosPlaylistId = 'PLA7VUwI0KNjI';

const fallbackVideos: Video[] = [
  { title: 'Deploy a Kubernetes Server in 3 Minutes', youtubeId: '9qw4NPD-Jz4' },
  { title: 'Install n8n with One Click', youtubeId: 'kO4ouF1c0zc' },
  { title: 'Install PocketBase (Self-Hosted Backend) in One Click', youtubeId: 'aj7jBycASs4' },
  { title: 'Install WordPress (Zero-Config CMS) in One Click', youtubeId: 'W-pbvrJv8Fk' },
];

export const videos: Video[] = generatedVideos.length > 0 ? generatedVideos : fallbackVideos;

export const installCommand = 'curl -fsSL https://docs.larakube.app/install.sh | bash';

/** Same installer, canary channel — it replaces the stable binary rather than sitting beside it. */
export const canaryInstallCommand = 'curl -fsSL https://docs.larakube.app/install.sh | bash -s -- --canary';

export const winInstallCommand = 'irm https://docs.larakube.app/install.ps1 | iex';

export const winCanaryInstallCommand = '$env:LARAKUBE_CHANNEL="canary"; irm https://docs.larakube.app/install.ps1 | iex';
