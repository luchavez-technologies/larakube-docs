/**
 * Every framework LaraKube CLI scaffolds, in one place.
 *
 * Status mirrors the "5. Frameworks and Scaffolding" table in Outline, and
 * Commons membership is wired into each scaffolder as it is verified — so a
 * change to either is one edit here, reflected on every framework page and the
 * index. The CLI's source of truth is `cli/app/Enums/AppFramework.php`.
 */

export type FrameworkStatus = 'verified' | 'reverifying' | 'unverified' | 'in-progress';

/** `joins`: the scaffolder joins the Plex Commons today. `on-verification`: wired as it is verified. */
export type CommonsMembership = 'joins' | 'on-verification' | 'not-applicable';

export type FrameworkGroup = 'PHP' | 'JavaScript & TypeScript' | 'Python' | 'Go, Rust, Java & .NET' | 'Static sites';

export interface Framework {
  slug: string;
  name: string;
  command: string;
  aliases: string[];
  icon: string;
  /** A light variant for marks that vanish on the dark theme. */
  iconDark?: string;
  language: string;
  group: FrameworkGroup;
  scaffoldsVia: 'official CLI' | 'templated';
  emitsManifests: boolean;
  commons: CommonsMembership;
  status: FrameworkStatus;
  tagline: string;
}

export const FRAMEWORK_GROUPS: FrameworkGroup[] = [
  'PHP',
  'JavaScript & TypeScript',
  'Python',
  'Go, Rust, Java & .NET',
  'Static sites',
];

export const FRAMEWORKS: Framework[] = [
  {
    slug: 'laravel', name: 'Laravel', command: 'new', aliases: [], icon: '/icons/laravel.svg',
    language: 'PHP', group: 'PHP', scaffoldsVia: 'templated', emitsManifests: true,
    commons: 'joins', status: 'reverifying',
    tagline: 'The framework LaraKube CLI was built around.',
  },
  {
    slug: 'laravel-go', name: 'Laravel Go', command: 'new --go', aliases: [], icon: '/icons/laravel.svg',
    language: 'Go', group: 'Go, Rust, Java & .NET', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'unverified',
    tagline: 'Laravel applications compiled to Go, with queues and scheduled jobs.',
  },
  {
    slug: 'laravel-rust', name: 'Laravel Rust', command: 'new --rust', aliases: [], icon: '/icons/rust.svg', iconDark: '/icons/rust-dark.svg',
    language: 'Rust', group: 'Go, Rust, Java & .NET', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'unverified',
    tagline: 'Laravel applications compiled to Rust, with queues and scheduled jobs.',
  },
  {
    slug: 'statamic', name: 'Statamic', command: 'statamic:new', aliases: [], icon: '/icons/statamic.svg',
    language: 'PHP', group: 'PHP', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'joins', status: 'unverified',
    tagline: 'Flat-file and database CMS on Laravel.',
  },
  {
    slug: 'wordpress', name: 'WordPress (Bedrock)', command: 'wordpress:new', aliases: ['wp:new'], icon: '/icons/wordpress.svg',
    language: 'PHP', group: 'PHP', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'joins', status: 'unverified',
    tagline: 'WordPress with Composer, a real .env and a web root that stays out of reach.',
  },
  {
    slug: 'nextjs', name: 'Next.js', command: 'nextjs:new', aliases: ['next:new'], icon: '/icons/nextjs.svg', iconDark: '/icons/nextjs-dark.svg',
    language: 'TypeScript', group: 'JavaScript & TypeScript', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'joins', status: 'unverified',
    tagline: 'Standalone output, a shared Redis cache and Prisma, ready for more than one pod.',
  },
  {
    slug: 'nestjs', name: 'NestJS', command: 'nestjs:new', aliases: [], icon: '/icons/nestjs.svg',
    language: 'TypeScript', group: 'JavaScript & TypeScript', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'unverified',
    tagline: 'Structured TypeScript APIs with a health check, a dev pod and a production image.',
  },
  {
    slug: 'adonisjs', name: 'AdonisJS', command: 'adonisjs:new', aliases: [], icon: '/icons/adonisjs.svg',
    language: 'TypeScript', group: 'JavaScript & TypeScript', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'in-progress',
    tagline: 'The batteries-included Node.js framework, with Lucid ORM.',
  },
  {
    slug: 'django', name: 'Django', command: 'django:new', aliases: [], icon: '/icons/django.svg', iconDark: '/icons/django-dark.svg',
    language: 'Python', group: 'Python', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'in-progress',
    tagline: 'The web framework for perfectionists, served by Gunicorn.',
  },
  {
    slug: 'fastapi', name: 'FastAPI', command: 'fastapi:new', aliases: [], icon: '/icons/fastapi.svg',
    language: 'Python', group: 'Python', scaffoldsVia: 'templated', emitsManifests: true,
    commons: 'on-verification', status: 'in-progress',
    tagline: 'Async Python APIs with Pydantic v2 and Alembic migrations.',
  },
  {
    slug: 'springboot', name: 'Spring Boot', command: 'springboot:new', aliases: [], icon: '/icons/springboot.svg',
    language: 'Java', group: 'Go, Rust, Java & .NET', scaffoldsVia: 'templated', emitsManifests: true,
    commons: 'on-verification', status: 'unverified',
    tagline: 'Spring Boot on Java 21 LTS with Actuator health checks.',
  },
  {
    slug: 'dotnet', name: 'ASP.NET Core', command: 'dotnet:new', aliases: [], icon: '/icons/dotnet.svg',
    language: 'C#', group: 'Go, Rust, Java & .NET', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'on-verification', status: 'unverified',
    tagline: 'ASP.NET Core Web APIs on .NET 10 LTS, with health checks.',
  },
  {
    slug: 'vite', name: 'Vite', command: 'vite:new', aliases: [], icon: '/icons/vite.svg',
    language: 'TypeScript', group: 'Static sites', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'not-applicable', status: 'unverified',
    tagline: 'React, Vue, Svelte or Solid single-page apps.',
  },
  {
    slug: 'astro', name: 'Astro', command: 'astro:new', aliases: [], icon: '/icons/astro.svg',
    language: 'TypeScript', group: 'Static sites', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'not-applicable', status: 'unverified',
    tagline: 'Content-first sites with islands of interactivity.',
  },
  {
    slug: 'docusaurus', name: 'Docusaurus', command: 'docs:new', aliases: [], icon: '/icons/docusaurus.svg',
    language: 'TypeScript', group: 'Static sites', scaffoldsVia: 'official CLI', emitsManifests: true,
    commons: 'not-applicable', status: 'unverified',
    tagline: 'Documentation sites, like the one you are reading.',
  },
];

export function getFramework(slug: string): Framework {
  const framework = FRAMEWORKS.find((f) => f.slug === slug);

  if (!framework) {
    throw new Error(`Unknown framework "${slug}" — add it to src/data/frameworks.ts.`);
  }

  return framework;
}

export const STATUS_LABELS: Record<FrameworkStatus, string> = {
  verified: '✅ Verified',
  reverifying: '🔁 Under re-verification',
  unverified: '🟡 Not yet verified',
  'in-progress': '🚧 Not deployable yet',
};

export const COMMONS_LABELS: Record<CommonsMembership, string> = {
  joins: '🏘️ Joins the Plex Commons',
  'on-verification': '🏘️ Joins the Plex Commons once verified',
  'not-applicable': 'No backing services to share',
};
