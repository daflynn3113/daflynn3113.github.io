import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  icon: ReactNode;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Docs-as-Code Architecture',
    icon: (
      <svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="12" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <path d="M24 24L16 32L24 40M40 24L48 32L40 40M35 21L29 43" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    description: (
      <>
        Structured Markdown, MDX, and Mermaid diagrams managed in Git with
        automated Vale style linting and GitHub Actions CI/CD pipelines.
      </>
    ),
  },
  {
    title: 'Interactive OpenAPI & SDKs',
    icon: (
      <svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="12" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <rect x="17" y="18" width="30" height="28" rx="4" stroke="#1d4ed8" strokeWidth="3" fill="none"/>
        <line x1="23" y1="26" x2="41" y2="26" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
        <line x1="23" y1="32" x2="37" y2="32" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
        <line x1="23" y1="38" x2="33" y2="38" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    description: (
      <>
        Machine-readable OpenAPI 3.1 specifications auto-extracted from FastAPI
        backends with live, testable endpoint documentation.
      </>
    ),
  },
  {
    title: 'AI-Ready & Enterprise Governance',
    icon: (
      <svg viewBox="0 0 64 64" width="84" height="84" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="12" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <circle cx="32" cy="22" r="5" fill="#1d4ed8"/>
        <circle cx="20" cy="42" r="5" fill="#2563eb"/>
        <circle cx="44" cy="42" r="5" fill="#2563eb"/>
        <path d="M32 27V33M32 33L20 37M32 33L44 37" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    description: (
      <>
        16+ years of enterprise style-guide rigor combined with semantic RAG
        chunking and <code>llms.txt</code> indexing for AI coding agents.
      </>
    ),
  },
];

function Feature({title, icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{marginBottom: '1rem'}}>
        {icon}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
