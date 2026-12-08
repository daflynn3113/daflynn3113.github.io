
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

  return (
    <Layout
      title={category?.title ?? 'Portfolio Category'}
      description={category?.description}>
      <main className="container margin-vert--lg">
        {category ? (
          <>
            <h1 className="pageTitle">{category.title}</h1>
            <p>{category.description}</p>

            <h2 className="portfolioSectionTitle" >Skills</h2>

            {skills.length > 0 ? (
              <div className="portfolioCardGrid">
                {skills.map((skill) => (
                  <Link
                    className="portfolioCard"
                    to={skill.path ?? '#' }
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
        ) : (
          <h1>Category not found</h1>
        )}
      </main>
    </Layout>
  );
}
