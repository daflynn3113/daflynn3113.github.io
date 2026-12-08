
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link';

type SkillCategory = {
  id: string;
  itemType: string;
  title: string;
  description: string;
  icon: string;
  path: string;
  sortOrder: number;
};

type PortfolioData = {
  items: SkillCategory[];
};

const categoryIcons: Record<string, ReactNode> = {
  'documentation-engineering': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="10" y="7" width="44" height="50" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M21 21H43M21 29H43M21 37H39M21 45H35" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  'user-manuals': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="10" y="7" width="44" height="50" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M21 21H43M21 29H43M21 37H39M21 45H35" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  'api-documentation': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M23 23L15 32L23 41M41 23L49 32L41 41M36 19L28 45" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  'docs-as-code': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <path d="M20 22H44M20 31H44M20 40H36" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
      <path d="M42 39L47 44L42 49" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  'ai-documentation': (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
      <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
      <circle cx="32" cy="22" r="5" fill="#1d4ed8"/>
      <circle cx="20" cy="43" r="5" fill="#2563eb"/>
      <circle cx="44" cy="43" r="5" fill="#2563eb"/>
      <path d="M32 27V34M32 34L20 38M32 34L44 38" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
};

function Feature({
  title,
  icon,
  description,
  path,
}: {
  title: string;
  icon: ReactNode;
  description: string;
  path: string;
}) {
  return (
    <Link to={path} className={styles.featureItem}>
      <div className={styles.featureIcon}>{icon}</div>
      <div className={styles.featureContent}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </Link>
  );
}

export default function HomepageFeatures(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;

  const categories = portfolio.items
    .filter((item) => item.itemType === 'skillCategory')
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.featureGrid}>
        {categories.map((category) => (
          <Feature
            key={category.id}
            title={category.title}
            description={category.description}
            icon={categoryIcons[category.icon]}
            path={category.path}
          />
        ))}
        </div>
      </div>
    </section>
  );
}
