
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
              onChange={(event) =>
                setSelectedIndex(Number(event.target.value))
              }>
              {documents.map((document, index) => (
                <option key={document.url} value={index}>
                  {document.platform} — Application v
                  {document.applicationVersion} — Manual v
                  {document.manualVersion}
                </option>
              ))}
            </select>

            <p>
              <a
                href={`${selectedDocument.url}#pagemode=bookmarks`}
                target="_blank"
                rel="noopener noreferrer">
                Open PDF in a new tab
              </a>
            </p>

            <iframe
              key={selectedDocument.url}
              src={`${selectedDocument.url}#pagemode=bookmarks`}
              title={`${sample?.title} — ${selectedDocument.platform} manual`}
              width="100%"
              height="850"
              style={{border: '1px solid #ccc'}}
            />
          </>
        ) : (
          <p>Coming soon . . .</p>
        )}
      </main>
    </Layout>
  );
}
