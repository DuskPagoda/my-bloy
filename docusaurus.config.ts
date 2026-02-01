import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '云原生技术分享',
  tagline: 'AI、云原生、云计算运维技术博客',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-domain.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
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
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '云原生技术分享',
      logo: {
        alt: 'Cloud Native Tech',
        src: 'img/cloud-native-logo.svg',
      },
      items: [
        {to: '/', label: '首页', position: 'left'},
        {to: '/blog', label: '博客', position: 'left'},
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '文档',
        },
        {
          href: 'https://github.com/yourusername',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '学习资源',
          items: [
            {
              label: '技术文档',
              to: '/docs/intro',
            },
            {
              label: '博客文章',
              to: '/blog',
            },
            {
              label: '标签归档',
              to: '/blog/tags',
            },
          ],
        },
        {
          title: '技术领域',
          items: [
            {
              label: '人工智能',
              to: '/blog/tags/ai',
            },
            {
              label: '云原生技术',
              to: '/blog/tags/云原生',
            },
            {
              label: '运维实践',
              to: '/blog/tags/运维',
            },
            {
              label: 'Kubernetes',
              to: '/blog/tags/kubernetes',
            },
          ],
        },
        {
          title: '社区',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/yourusername',
            },
            {
              label: 'Twitter',
              href: 'https://twitter.com/yourusername',
            },
            {
              label: '知乎',
              href: 'https://zhihu.com/people/yourusername',
            },
          ],
        },
        {
          title: '更多',
          items: [
            {
              label: '关于本站',
              to: '/docs/intro',
            },
            {
              label: '友情链接',
              to: '/docs/intro',
            },
            {
              label: 'RSS 订阅',
              to: '/blog/rss.xml',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 云原生技术分享 | 专注 AI、云原生、运维技术`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
