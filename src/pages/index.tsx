import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {usePluginData} from '@docusaurus/useGlobalData';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/blog">
            探索博客 →
          </Link>
        </div>
      </div>
    </header>
  );
}

// 分类卡片
const categories = [
  {
    title: '🤖 人工智能',
    description: 'AI、机器学习、大模型、智能运维',
    link: '/blog/tags/ai',
    color: '#10b981',
  },
  {
    title: '☁️ 云原生',
    description: 'Kubernetes、Docker、微服务、Service Mesh',
    link: '/blog/tags/云原生',
    color: '#3b82f6',
  },
  {
    title: '⚙️ 云计算运维',
    description: 'DevOps、SRE、监控告警、自动化运维',
    link: '/blog/tags/运维',
    color: '#8b5cf6',
  },
];

function CategoryCard({title, description, link, color}) {
  return (
    <div className={styles.categoryCard}>
      <Link to={link} className={styles.categoryLink}>
        <div className={styles.categoryIcon} style={{backgroundColor: color}}>
          {title.split(' ')[0]}
        </div>
        <div className={styles.categoryContent}>
          <Heading as="h3" className={styles.categoryTitle}>
            {title}
          </Heading>
          <p className={styles.categoryDesc}>{description}</p>
        </div>
      </Link>
    </div>
  );
}

function RecentPosts() {
  // 这里可以后续集成真实的博客数据
  const recentPosts = [
    {
      title: 'Kubernetes 集群管理最佳实践',
      date: '2024-01-15',
      excerpt: '深入探讨 Kubernetes 集群的管理策略、资源优化和故障排查...',
      link: '/blog',
      tags: ['Kubernetes', '云原生'],
    },
    {
      title: 'AI 辅助运维实践分享',
      date: '2024-01-10',
      excerpt: '如何利用大模型技术提升运维效率，实现智能化运维...',
      link: '/blog',
      tags: ['AI', '运维'],
    },
    {
      title: 'Docker 容器化部署实战',
      date: '2024-01-05',
      excerpt: '从零开始学习 Docker 容器技术，掌握容器化部署的核心要点...',
      link: '/blog',
      tags: ['Docker', '云原生'],
    },
  ];

  return (
    <div className={styles.recentPosts}>
      {recentPosts.map((post, idx) => (
        <article key={idx} className={styles.postCard}>
          <div className={styles.postMeta}>
            <time className={styles.postDate}>{post.date}</time>
          </div>
          <Heading as="h3" className={styles.postTitle}>
            <Link to={post.link}>{post.title}</Link>
          </Heading>
          <p className={styles.postExcerpt}>{post.excerpt}</p>
          <div className={styles.postTags}>
            {post.tags.map((tag, i) => (
              <span key={i} className={styles.tag}>{tag}</span>
            ))}
          </div>
        </article>
      ))}
      <div className={styles.viewMore}>
        <Link to="/blog" className="button button--secondary button--lg">
          查看所有文章 →
        </Link>
      </div>
    </div>
  );
}

function Sidebar() {
  const stats = [
    { label: '文章总数', value: '50+' },
    { label: '技术分享', value: '专注技术' },
    { label: '持续更新', value: '保持活跃' },
  ];

  const tags = [
    'Kubernetes', 'Docker', 'AI', 'DevOps', 'SRE',
    'Prometheus', 'Service Mesh', '大模型', '自动化', '监控'
  ];

  return (
    <aside className={styles.sidebar}>
      {/* 关于站点 */}
      <div className={styles.sidebarCard}>
        <Heading as="h3" className={styles.sidebarTitle}>关于本站</Heading>
        <p className={styles.sidebarText}>
          专注于人工智能、云原生技术和云计算运维领域的技术分享博客。
          分享实战经验、最佳实践和技术洞察。
        </p>
      </div>

      {/* 统计信息 */}
      <div className={styles.sidebarCard}>
        <Heading as="h3" className={styles.sidebarTitle}>站点统计</Heading>
        <div className={styles.stats}>
          {stats.map((stat, idx) => (
            <div key={idx} className={styles.statItem}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 热门标签 */}
      <div className={styles.sidebarCard}>
        <Heading as="h3" className={styles.sidebarTitle}>热门标签</Heading>
        <div className={styles.tagCloud}>
          {tags.map((tag, idx) => (
            <Link key={idx} to={`/blog/tags/${tag}`} className={styles.tagItem}>
              {tag}
            </Link>
          ))}
        </div>
      </div>

      {/* 订阅 */}
      <div className={clsx(styles.sidebarCard, styles.subscribeCard)}>
        <Heading as="h3" className={styles.sidebarTitle}>订阅更新</Heading>
        <p className={styles.sidebarText}>
          关注我们的 GitHub 获取最新技术文章更新。
        </p>
        <Link
          to="https://github.com/yourusername"
          className="button button--primary button--block">
          关注 GitHub
        </Link>
      </div>
    </aside>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="专注于人工智能、云原生技术和云计算运维的技术分享博客">
      <HomepageHeader />
      <main className={styles.mainContent}>
        <div className="container">
          {/* 分类导航 */}
          <section className={styles.categoriesSection}>
            <div className={styles.categories}>
              {categories.map((props, idx) => (
                <CategoryCard key={idx} {...props} />
              ))}
            </div>
          </section>

          {/* 双栏布局 */}
          <div className={styles.blogLayout}>
            {/* 主内容区 - 左侧 */}
            <div className={styles.mainColumn}>
              <Heading as="h2" className={styles.sectionTitle}>
                最新文章
              </Heading>
              <RecentPosts />
            </div>

            {/* 侧边栏 - 右侧 */}
            <Sidebar />
          </div>
        </div>
      </main>
    </Layout>
  );
}
