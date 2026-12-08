
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  description?: string | {brief?: string};
  organization?: string;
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

  const workSamples = skill
    ? portfolio.items
        .filter(
          (item) =>
            item.itemType === 'workSample' &&
            item.parentMenuID === skill.id,
        )
        .sort(
          (a, b) =>
            (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
        )
    : [];

  return (
    <Layout
      title={skill?.title ?? 'Portfolio Skill'}
      description={
        typeof skill?.description === 'string'
          ? skill.description
          : undefined
      }>
      <main className="container margin-vert--lg">
        {skill ? (
          <>
            <h1 className="pageTitle">{skill.title}</h1>

            {typeof skill.description === 'string' && (
              <p>{skill.description}</p>
            )}

            <h2 className="portfolioSectionTitle">
              Work Samples
            </h2>

            {workSamples.length > 0 ? (
              <div className="portfolioCardGrid">
                {workSamples.map((sample) => (
                  <Link
                    className="portfolioCard"
                    to={sample.path ?? '#'}
                    key={sample.id}>
                    <h3>{sample.title}</h3>

                    {sample.organization && (
                      <p>{sample.organization}</p>
                    )}

                    {typeof sample.description === 'object' &&
                      sample.description?.brief && (
                        <p>{sample.description.brief}</p>
                      )}

                    {typeof sample.description === 'string' && (
                      <p>{sample.description}</p>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <p>Work samples will be added here.</p>
            )}
          </>
        ) : (
          <h1>Skill not found</h1>
        )}
      </main>
    </Layout>
  );
}
