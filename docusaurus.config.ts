import 'dotenv/config';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {brand} from './src/brand';

const config: Config = {
  title: brand.name,
  tagline: 'Your apps and your team’s tools, on servers you own',
  favicon: 'img/larakube-icon.png',

  url: 'https://docs.larakube.app',
  baseUrl: '/',

  organizationName: 'Luchavez Techonologies',
  projectName: 'LaraKube CLI',

  onBrokenLinks: 'warn',
  
  markdown: {
    format: 'detect',
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    }
  },

  themes: ['@docusaurus/theme-mermaid'],

  // Instrument Sans, the font LaraKube Cloud uses, from the same host Cloud loads it from.
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.bunny.net'}},
  ],
  stylesheets: [
    {href: 'https://fonts.bunny.net/css?family=instrument-sans:400,500,600,700&display=swap'},
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Enable Faster plugin for better performance
  future: {
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      lightningCssMinimizer: true,
      rspackBundler: true,
      mdxCrossCompilerCache: true,
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/docs',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {name: 'keywords', content: 'laravel, kubernetes, k8s, docker, php, orchestration, cli, devops, larakube, mcp, model context protocol, k3d, self-healing infrastructure, laravel cloud'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'og:type', content: 'website'},
      {name: 'og:site_name', content: 'LaraKube'},
    ],
    image: 'img/larakube-icon.png', // Fallback social image
    navbar: {
      title: brand.name,
      logo: {
        alt: 'LaraKube Logo',
        src: 'img/larakube-icon.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {href: 'https://cloud.larakube.app', label: 'LaraKube Cloud', position: 'left'},
        {to: '/download', label: 'Download', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'dropdown',
          label: 'GitHub',
          position: 'right',
          items: [
            {
              label: 'LaraKube CLI',
              href: 'https://github.com/luchavez-technologies/larakube-cli',
            },
            {
              label: 'LaraKube Desktop',
              href: 'https://github.com/luchavez-technologies/larakube-desktop',
            },
          ],
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Start here',
              to: '/docs/',
            },
            {
              label: 'LaraKube Cloud',
              to: '/docs/cloud/overview',
            },
            {
              label: 'LaraKube Desktop',
              to: '/docs/desktop/get-started',
            },
            {
              label: 'LaraKube CLI',
              to: '/docs/cli/introduction',
            },
            {
              label: 'Architecture',
              to: '/docs/architecture/philosophy',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Contribute to CLI',
              href: 'https://github.com/luchavez-technologies/larakube-cli',
            },
            {
              label: 'Contribute to Desktop',
              href: 'https://github.com/luchavez-technologies/larakube-desktop',
            },
            {
              label: 'Contribute to Docs',
              href: 'https://github.com/luchavez-technologies/larakube-docs',
            },
          ],
        },
        {
          title: 'Creator',
          items: [
            {
              label: 'Portfolio',
              href: 'https://james.luchtech.dev',
            },
            {
              label: 'LinkedIn (Open for Work! 🚀)',
              href: 'https://www.linkedin.com/in/luchaveztech/',
            },
            {
              label: 'Email: james@luchtech.dev',
              href: 'mailto:james@luchtech.dev',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} LaraKube CLI. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['php', 'bash', 'yaml', 'json'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'forest'},
      options: {
        flowchart: {
          padding: 22,
          nodeSpacing: 60,
          rankSpacing: 70,
          subGraphTitleMargin: {top: 6, bottom: 14},
        },
      },
    },
    algolia: {
      appId: process.env.ALGOLIA_APP_ID || 'NO_APP_ID',
      apiKey: process.env.ALGOLIA_API_KEY || 'NO_API_KEY',
      indexName: process.env.ALGOLIA_INDEX_NAME || 'LaraKube Documentation',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
