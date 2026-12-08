
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parse} from 'yaml';

type PortfolioCategory = {
  itemType: string;
  title: string;
  path: string;
  sortOrder?: number;
};

const portfolioData = parse(
  readFileSync(
    join(process.cwd(), 'static/data/portfolio.yaml'),
    'utf8',
  ),
);

const portfolioNavItems = (portfolioData.items as PortfolioCategory[])
  .filter((item) => item.itemType === 'skillCategory')
  .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
  .map((item) => ({
    to: item.path,
    label: item.title,
    position: 'left' as const,
  }));

const config: Config = {
  plugins: [
  require.resolve('./plugins/portfolio-data'),
  ],
  title: 'David A. Flynn | Technical Writer',
  tagline:
    'Software Documentation | API Documentation | Docs-as-Code | AI Documentation',
  favicon: 'img/gs_logo.png',

  url: 'https://daflynn3113.github.io',
  baseUrl: '/',

  organizationName: 'daflynn3113',
  projectName: 'daflynn3113.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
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
    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'David A. Flynn',
      logo: {
        alt: 'David A. Flynn Logo',
        src: 'img/gs_logo.png',
      },
      items: [
      ...portfolioNavItems,
      {
        to: '/blog',
        label: 'Blog',
        position: 'left',
      },
      {
        href: 'https://github.com/daflynn3113/daflynn3113.github.io',
        label: 'GitHub',
        position: 'right',
      },
    ],
    },

    footer: {
      style: 'light',
      copyright: `Copyright © ${new Date().getFullYear()} David A. Flynn. All rights reserved.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
