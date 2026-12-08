
import type {ReactNode} from 'react';
import {useState} from 'react';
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

export default function PortfolioWorkSample(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const currentPath = location.pathname.replace(/\/$/, '');

  const sample = portfolio.items.find(
    (item) =>
      item.itemType === 'workSample' &&
      item.path?.replace(/\/$/, '') === currentPath,
  );

  const documents = sample?.documents ?? [];
  const selectedDocument = documents[selectedIndex];

  return (
    <Layout
      title={sample?.title ?? 'Work Sample'}
      description="Portfolio work sample">
      <main className="container margin-vert--lg">
        <h1>{sample?.title ?? 'Work Sample'}</h1>

        {documents.length > 0 && selectedDocument ? (
          <>
            <label htmlFor="document-selector">
              Select manual:
            </label>

            <select
              id="document-selector"
              value={selectedIndex}
              onChange={(event) => {
                setIsLoading(true);
                setSelectedIndex(Number(event.target.value));
              }}>
              {documents.map((document, index) => (
                <option key={document.url} value={index}>
                  {document.platform} — Application v
                  {document.applicationVersion} — Manual v
                  {document.manualVersion}
                </option>
              ))}
            </select>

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
                <p>Loading manual . . . Please wait.</p>
              </div>
            )}

            <iframe
              key={selectedDocument.embedUrl}
              src={`${selectedDocument.embedUrl}#pagemode=outline`}
              title={`${sample?.title} — ${selectedDocument.platform} manual`}
              width="100%"
              height="850"
              onLoad={() => setIsLoading(false)}
              style={{
                border: '1px solid #ccc',
                display: isLoading ? 'none' : 'block',
              }}
            />

            <style>{`
              @keyframes pdf-spin {
                to {
                  transform: rotate(360deg);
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
