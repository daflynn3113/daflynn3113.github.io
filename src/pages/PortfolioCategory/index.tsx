
import type {ReactNode} from 'react';
import {useState} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  description?: string;
  documentUrl?: string;
  path?: string;
  parentMenuID?: string | null;
  sortOrder?: number;
};

type PortfolioData = {
  items: PortfolioItem[];
};

export default function PortfolioCategory(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  const currentPath =
    location.pathname.replace(/\/+$/, '') || '/';

  const category = portfolio.items.find(
    (item) =>
      item.itemType === 'skillCategory' &&
      item.path?.replace(/\/+$/, '') === currentPath,
  );

  const skills = category
    ? portfolio.items
        .filter(
          (item) =>
            item.itemType === 'skill' &&
            item.parentMenuID === category.id,
        )
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    : [];

  const trackCvDownload = (position: string) => {
    window.gtag?.('event', 'cv_download_click', {
      document_name: 'David A. Flynn CV',
      button_position: position,
    });
  };

  return (
    <Layout
      title={category?.title ?? 'Portfolio Category'}
      description={category?.description}>
      <main className="container margin-vert--lg">
        {category ? (
          <>
            <h1 className="pageTitle">{category.title}</h1>
            <p>{category.description}</p>

            {category.documentUrl ? (
              <>
                {isLoading && (
                  <div
                    style={{
                      height: '850px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                    }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        border: '4px solid var(--ifm-color-emphasis-300)',
                        borderTopColor: 'var(--ifm-color-primary)',
                        borderRadius: '50%',
                        animation: 'pdf-spin 1s linear infinite',
                      }}
                    />
                    <p>Loading document . . . Please wait.</p>
                  </div>
                )}

                {!isLoading && (
                  <div style={{marginBottom: '16px'}}>
                    <a
                      className="button button--primary"
                      href={category.documentUrl}
                      download="David-A-Flynn-CV.pdf"
                      onClick={() => trackCvDownload('above_iframe')}>
                      Download CV
                    </a>
                  </div>
                )}

                <iframe
                  src={category.documentUrl}
                  title={`${category.title} PDF`}
                  width="100%"
                  height="850"
                  onLoad={() => setIsLoading(false)}
                  style={{
                    border: '1px solid #ccc',
                    display: isLoading ? 'none' : 'block',
                  }}
                />

                {!isLoading && (
                  <div style={{marginTop: '16px'}}>
                    <a
                      className="button button--primary"
                      href={category.documentUrl}
                      download="David-A-Flynn-CV.pdf"
                      onClick={() => trackCvDownload('below_iframe')}>
                      Download CV
                    </a>
                  </div>
                )}

                <style>{`
                  @keyframes pdf-spin {
                    to {
                      transform: rotate(360deg);
                    }
                  }
                `}</style>
              </>
            ) : (
              <>
                <h2 className="portfolioSectionTitle">Skills</h2>
                {skills.length > 0 ? (
                  <div className="portfolioCardGrid">
                    {skills.map((skill) => (
                      <Link
                        className="portfolioCard"
                        to={skill.path ?? '#'}
                        key={skill.id}>
                        <h3>{skill.title}</h3>
                        {skill.description && <p>{skill.description}</p>}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p>Skills will be added here.</p>
                )}
              </>
            )}
          </>
        ) : (
          <h1>Category not found</h1>
        )}
      </main>
    </Layout>
  );
}
