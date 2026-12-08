
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import {useLocation} from '@docusaurus/router';

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  description?: string;
  path?: string;
  parentMenuID?: string | null;
  sortOrder?: number;
};

type PortfolioData = {
  items: PortfolioItem[];
};

export default function PortfolioSkill(): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;
  const location = useLocation();

  const currentPath =
    location.pathname.replace(/\/+$/, '') || '/';

  const skill = portfolio.items.find(
    (item) =>
      item.itemType === 'skill' &&
      item.path?.replace(/\/+$/, '') === currentPath,
  );

  return (
    <Layout
      title={skill?.title ?? 'Portfolio Skill'}
      description={skill?.description}>
      <main className="container margin-vert--lg">
        {skill ? (
          <>
            <h1 className="pageTitle">{skill.title}</h1>
            <p>{skill.description}</p>
            <h2 className="portfolioSectionTitle">
              Work Samples
            </h2>
            <p>Work Samples will be added here.</p>
          </>
        ) : (
          <h1>Skill not found</h1>
        )}
      </main>
    </Layout>
  );
}
