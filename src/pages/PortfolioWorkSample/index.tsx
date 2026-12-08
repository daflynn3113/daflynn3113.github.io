
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  path?: string;
};

type PortfolioData = {
  items: PortfolioItem[];
};

export default function PortfolioWorkSample(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();

  const currentPath = location.pathname.replace(/\/$/, '');

  const sample = portfolio.items.find(
    (item) =>
      item.itemType === 'workSample' &&
      item.path?.replace(/\/$/, '') === currentPath,
  );

  return (
    <Layout
      title={sample?.title ?? 'Work Sample'}
      description="Portfolio work sample">
      <main className="container margin-vert--lg">
        <h1>{sample?.title ?? 'Work Sample'}</h1>
        <p>Coming soon...</p>
      </main>
    </Layout>
  );
}
