import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'index',
    {
      type: 'category',
      label: 'LaraKube Cloud',
      link: {type: 'doc', id: 'cloud/overview'},
      items: ['security/cloud-access'],
    },
    {
      type: 'category',
      label: 'LaraKube Desktop',
      link: {type: 'doc', id: 'desktop/get-started'},
      items: ['desktop/windows', 'desktop/servers', 'desktop/tools', 'desktop/projects', 'desktop/backups'],
    },
    {
      type: 'html',
      value: '<span class="sidebar-section-title">For developers: LaraKube CLI</span>',
      defaultStyle: true,
    },
    {
      type: 'category',
      label: 'About LaraKube CLI',
      items: ['cli/introduction', 'architecture/philosophy'],
    },
    {
      type: 'category',
      label: 'Why LaraKube CLI',
      items: [
        'why/comparison',
        'why/larakube-vs-swarm',
      ],
    },
    {
      type: 'category',
      label: 'Getting Started (CLI, advanced)',
      items: [
        'onboarding/installation',
        'onboarding/cluster-tools-only',
        {
          type: 'category',
          label: 'Operating Systems',
          items: [
            'onboarding/operating-systems/macos',
            'onboarding/operating-systems/linux',
            'onboarding/operating-systems/windows',
          ],
        },
        'onboarding/first-app',
        'onboarding/full-flight-plan',
        'onboarding/configuration',
        'onboarding/without-the-cli',
        'onboarding/glossary',
      ],
    },
    {
      type: 'category',
      label: '🧩 Frameworks',
      link: {type: 'doc', id: 'frameworks/index'},
      items: [
        {
          type: 'category',
          label: 'PHP',
          items: ['frameworks/laravel', 'frameworks/statamic', 'frameworks/wordpress'],
        },
        {
          type: 'category',
          label: 'JavaScript & TypeScript',
          items: ['frameworks/nextjs', 'frameworks/nestjs', 'frameworks/adonisjs'],
        },
        {
          type: 'category',
          label: 'Python',
          items: ['frameworks/django', 'frameworks/fastapi'],
        },
        {
          type: 'category',
          label: 'Go, Rust, Java & .NET',
          items: ['frameworks/laravel-go', 'frameworks/laravel-rust', 'frameworks/springboot', 'frameworks/dotnet'],
        },
        {
          type: 'category',
          label: 'Static sites',
          items: ['frameworks/vite', 'frameworks/astro', 'frameworks/docusaurus'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Architecture Concepts',
      items: [
        'architecture/at-a-glance',
        'architecture/cluster-tools-and-your-apps',
        'architecture/infrastructure',
        'architecture/provisioning',
        'architecture/blueprint-anatomy',
        'architecture/multi-blueprint',
        'architecture/networking',
        'architecture/shared-storage',
        'architecture/startup-sequence',
      ],
    },
    {
      type: 'category',
      label: 'Foundations & Tooling',
      items: [
        'foundations/safety-reliability',
        'foundations/tooling',
      ],
    },
    {
      type: 'category',
      label: '🧰 Cluster Tools',
      items: [
        'tools/index',
        'tools/mail',
        'tools/webmail',
      ],
    },
    {
      type: 'category',
      label: 'The Basics (Commands)',
      items: [
        'commands/operations',
        'commands/management',
        'commands/networking',
        'commands/development',
        'commands/cluster',
        'commands/cloud',
      ],
    },
    {
      type: 'category',
      label: 'Daily Development',
      items: [
        'development/hmr',
        'development/logs',
        'development/monitoring',
        'development/tunneling',
        'development/ai-native-orchestration',
      ],
    },
    {
      type: 'category',
      label: 'Digging Deeper (Deployment)',
      items: [
        'deployment/overview',
        'deployment/journey',
        'deployment/how-builds-work',
        'deployment/scaling-journey',
        'architecture/single-node-hero',
        'deployment/multiple-projects',
        'deployment/two-envs-one-server',
        'deployment/plex-resources',
        'deployment/airgapped-bundles',
        'deployment/manual-deploy',
        'deployment/github-actions',
        'deployment/cloud-create',
        'deployment/doks-quickstart',
      ],
    },
    {
      type: 'category',
      label: 'Security',
      items: [
        'security/overview',
        'deployment/surgical-credentials',
        'security/rotating-credentials',
        'security/server-hardening',
      ],
    },
    {
      type: 'category',
      label: 'Teams',
      items: [
        'teams/overview',
      ],
    },
    {
      type: 'category',
      label: 'Ecosystem & Advanced',
      items: [
        {
          type: 'category',
          label: 'Laravel Ecosystem',
          items: [
            'laravel-ecosystem/octane',
            'laravel-ecosystem/reverb',
            'laravel-ecosystem/horizon',
            'laravel-ecosystem/scheduling',
            'laravel-ecosystem/scout',
          ],
        },
        {
          type: 'category',
          label: 'Databases',
          items: [
            'databases/overview',
            'databases/postgresql',
            'databases/redis',
          ],
        },
        'frontend-stacks/overview',
        'storage/overview',
        'blueprints/overview',
        'lifecycle/index',
        'troubleshooting/common-issues',
      ],
    },
    {
      type: 'category',
      label: 'Community',
      items: [
        'community/mission-vision',
        'community/changelog',
        'community/roadmap',
      ],
    },
  ],
};

export default sidebars;
