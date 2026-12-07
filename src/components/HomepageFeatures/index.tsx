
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
    title: 'User Manuals',
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <rect x="10" y="7" width="44" height="50" rx="5" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <path d="M21 21H43M21 29H43M21 37H39M21 45H35" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
    description: (
      <>
        Professional software and hardware documentation, including
        Windows and macOS application manuals, structured content,
        and enterprise documentation.
      </>
    ),
  },
  {
    title: 'API Documentation',
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <path d="M23 23L15 32L23 41M41 23L49 32L41 41M36 19L28 45" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    description: (
      <>
        Independent API documentation projects featuring OpenAPI
        specifications, endpoint descriptions, request and response
        examples, and Prism mock-server workflows.
      </>
    ),
  },
  {
    title: 'Docs-as-Code',
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <path d="M20 22H44M20 31H44M20 40H36" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
        <path d="M42 39L47 44L42 49" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    description: (
      <>
        Practical work with Markdown, Docusaurus, Git, and GitHub,
        exploring structured content and documentation workflows
        alongside traditional publishing methods.
      </>
    ),
  },
  {
    title: 'AI Documentation',
    icon: (
      <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
        <rect x="8" y="8" width="48" height="48" rx="9" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2.5"/>
        <circle cx="32" cy="22" r="5" fill="#1d4ed8"/>
        <circle cx="20" cy="43" r="5" fill="#2563eb"/>
        <circle cx="44" cy="43" r="5" fill="#2563eb"/>
        <path d="M32 27V34M32 34L20 38M32 34L44 38" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    description: (
      <>
        Independent work exploring AI-ready documentation, AI-assisted
        documentation workflows, and Project Dronacharya, with an
        emphasis on structure, consistency, and content quality.
      </>
    ),
  },
];

function Feature({title, icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--6', styles.featureItem)}>
      <div className={styles.featureIcon}>
        {icon}
      </div>
      <div className={styles.featureContent}>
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
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
