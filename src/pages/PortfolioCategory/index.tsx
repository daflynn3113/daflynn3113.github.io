
import React, {useState, useEffect} from 'react';
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';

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

type PdfStatus = 'checking' | 'ready' | 'error';

export default function PortfolioCategory(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();

  const [pdfStatus, setPdfStatus] = useState<PdfStatus>('checking');
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');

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

  useEffect(() => {
    if (!category?.documentUrl) {
      return;
    }

    let cancelled = false;

    setPdfStatus('checking');
    setIsLoading(true);
    setErrorMessage('');

    fetch(category.documentUrl, {
      method: 'HEAD',
      cache: 'no-store',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status}.`);
        }

        const contentType = response.headers.get('content-type') ?? '';

        if (!contentType.toLowerCase().includes('application/pdf')) {
          throw new Error('The requested file is not being served as a PDF.');
        }

        if (!cancelled) {
          setPdfStatus('ready');
        }
      })
      .catch((error: Error) => {
        if (!cancelled) {
          setErrorMessage(error.message);
          setPdfStatus('error');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [category?.documentUrl, retryCount]);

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
                {pdfStatus === 'checking' && (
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
                    <p>Checking document availability . . .</p>
                  </div>
                )}

                {pdfStatus === 'error' && (
                  <div
                    style={{
                      minHeight: '300px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                      padding: '2rem',
                      border: '1px solid var(--ifm-color-emphasis-300)',
                      borderRadius: '8px',
                      textAlign: 'center',
                    }}>
                    <h2>Document Unavailable</h2>

                    <p>
                      Sorry, the PDF could not be loaded.
                      Please check your connection and try again.
                    </p>

                    <button
                      className="button button--primary"
                      onClick={() => setRetryCount((count) => count + 1)}>
                      Retry
                    </button>
                  </div>
                )}

                {pdfStatus === 'ready' && (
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

                    <iframe
                      key={retryCount}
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
                  </>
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
