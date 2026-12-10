
import type {ReactNode} from 'react';
import {useState, useEffect} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';

type PortfolioDocument = {
  platform: string;
  applicationVersion: string;
  manualVersion: string;
  format: string;
  url: string;
  embedUrl: string;
};

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  path?: string;
  documents?: PortfolioDocument[];
};

type PortfolioData = {
  items: PortfolioItem[];
};

type PdfStatus = 'checking' | 'ready' | 'error';

export default function PortfolioWorkSample(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [pdfStatus, setPdfStatus] = useState<PdfStatus>('checking');
  const [retryCount, setRetryCount] = useState(0);

  const currentPath = location.pathname.replace(/\/$/, '');

  const sample = portfolio.items.find(
    (item) =>
      item.itemType === 'workSample' &&
      item.path?.replace(/\/$/, '') === currentPath,
  );

  const documents = sample?.documents ?? [];
  const selectedDocument = documents[selectedIndex];

  useEffect(() => {
    if (!selectedDocument?.url) {
      return;
    }

    let cancelled = false;

    fetch(selectedDocument.url, {
      method: 'HEAD',
      cache: 'no-store',
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status}.`);
        }

        if (!cancelled) {
          setPdfStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPdfStatus('error');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDocument?.url, retryCount]);

  const retryPdf = () => {
    setIsLoading(true);
    setPdfStatus('checking');
    setRetryCount((count) => count + 1);
  };

  return (
    <Layout
      title={sample?.title ?? 'Work Sample'}
      description="Portfolio work sample">
      <main className="container margin-vert--lg">
        <h1>{sample?.title ?? 'Work Sample'}</h1>

        {documents.length > 0 && selectedDocument ? (
          <>
            <label
              htmlFor="document-selector"
              className="document-selector-label">
              Select document:
            </label>

            <select
              id="document-selector"
              className="document-selector"
              value={selectedIndex}
              onChange={(event) => {
                setIsLoading(true);
                setPdfStatus('checking');
                setZoom(100);
                setSelectedIndex(Number(event.target.value));
              }}>
              {documents.map((document, index) => (
                <option key={document.url} value={index}>
                  {decodeURIComponent(document.url.split('/').pop() ?? '')}
                </option>
              ))}
            </select>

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
                  Sorry, this PDF could not be loaded.
                  Please check your connection and try again.
                </p>

                <button
                  type="button"
                  className="button button--primary"
                  onClick={retryPdf}>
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

                <div
                  style={{
                    height: '850px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}>

                  {/* Floating PDF zoom controls */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      zIndex: 10,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 10px',
                      border: '1px solid var(--ifm-color-emphasis-300)',
                      borderRadius: '8px',
                      background: 'var(--ifm-background-surface-color)',
                      color: 'var(--ifm-font-color-base)',
                    }}>

                    <button
                      type="button"
                      aria-label="Zoom out"
                      disabled={zoom <= 50}
                      onClick={() => setZoom((z) => Math.max(50, z - 10))}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'inherit',
                        fontSize: '20px',
                        cursor: zoom <= 50 ? 'default' : 'pointer',
                        opacity: zoom <= 50 ? 0.4 : 1,
                      }}>
                      −
                    </button>

                    <button
                      type="button"
                      aria-label="Reset zoom"
                      onClick={() => setZoom(100)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'inherit',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}>
                      {zoom}%
                    </button>

                    <button
                      type="button"
                      aria-label="Zoom in"
                      disabled={zoom >= 200}
                      onClick={() => setZoom((z) => Math.min(200, z + 10))}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'inherit',
                        fontSize: '20px',
                        cursor: zoom >= 200 ? 'default' : 'pointer',
                        opacity: zoom >= 200 ? 0.4 : 1,
                      }}>
                      +
                    </button>
                  </div>

                  {/* PDF viewer */}
                  <iframe
                    key={`${selectedDocument.embedUrl}-${zoom}-${retryCount}`}
                    src={`${selectedDocument.embedUrl}#zoom=${zoom}`}
                    title={`${sample?.title} — ${selectedDocument.platform} manual`}
                    width="100%"
                    height="900"
                    onLoad={() => setIsLoading(false)}
                    style={{
                      border: '1px solid #ccc',
                      display: isLoading ? 'none' : 'block',
                      transform: 'translateY(-50px)',
                    }}
                  />

                  {/* PDF loading-style progress bar */}
                  <div className="pdf-scanner" aria-hidden="true">
                    <span className="pdf-scanner-progress" />
                  </div>
                </div>
              </>
            )}

            <style>{`
              .document-selector-label {
                display: block;
                margin-bottom: 8px;
                font-weight: 600;
              }

              .document-selector {
                display: block;
                width: 100%;
                max-width: 520px;
                padding: 12px 16px;
                margin-bottom: 20px;
                border: 1px solid var(--ifm-color-emphasis-300);
                border-radius: 8px;
                background-color: var(--ifm-background-surface-color);
                color: var(--ifm-font-color-base);
                font-size: 1rem;
                cursor: pointer;
                transition: border-color 0.2s ease, box-shadow 0.2s ease;
              }

              .document-selector:hover {
                border-color: var(--ifm-color-primary);
              }

              .document-selector:focus {
                outline: none;
                border-color: var(--ifm-color-primary);
                box-shadow: 0 0 0 3px var(--ifm-color-primary-lightest);
              }

              @keyframes pdf-spin {
                to {
                  transform: rotate(360deg);
                }
              }

              /* YouTube-style loading progress */
              .pdf-scanner {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 7px;
                z-index: 20;
                overflow: hidden;
                pointer-events: none;
              }

              .pdf-scanner-progress {
                display: block;
                width: 100%;
                height: 100%;
                background: #ff0000;
                transform: scaleX(0);
                transform-origin: left center;
                animation: pdf-progress 3s ease-in-out forwards;
              }

              @keyframes pdf-progress {
                from {
                  transform: scaleX(0);
                }
                to {
                  transform: scaleX(1);
                }
              }
            `}</style>
          </>
        ) : (
          <p>Coming soon . . .</p>
        )}
      </main>
    </Layout>
  );
}
