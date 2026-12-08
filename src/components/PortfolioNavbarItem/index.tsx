
import type {ReactNode} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import Link from '@docusaurus/Link';

type PortfolioItem = {
  id: string;
  itemType: string;
  title: string;
  path?: string;
  parentMenuID?: string | null;
  sortOrder?: number;
  status?: string;
};

type PortfolioData = {
  items: PortfolioItem[];
};

type Props = {
  position?: string;
};

export default function PortfolioNavbarItem(
  _props: Props,
): ReactNode {
  const portfolio = usePluginData('portfolio-data') as PortfolioData;

  const items = portfolio.items.filter(
    (item) => item.status !== 'unavailable',
  );

  const categories = items
    .filter((item) => item.itemType === 'skillCategory')
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  return (
    <div className="navbar__items navbar__items--left portfolioNavItems">
      {categories.map((category) => {
        const skills = items
          .filter(
            (item) =>
              item.itemType === 'skill' &&
              item.parentMenuID === category.id,
          )
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

        return (
          <div className="portfolioNavItem" key={category.id}>
            <Link
              className="navbar__link"
              to={category.path ?? '#'}>
              {category.title}
            </Link>

            {skills.length > 0 && (
              <ul className="portfolioNavDropdown">
                {skills.map((skill) => {
                  const samples = items
                    .filter(
                      (item) =>
                        item.itemType === 'workSample' &&
                        item.parentMenuID === skill.id,
                    )
                    .sort(
                      (a, b) =>
                        (a.sortOrder ?? 0) - (b.sortOrder ?? 0),
                    );

                  return (
                    <li className="portfolioNavSubItem" key={skill.id}>
                      <Link to={skill.path ?? '#'}>
                        {skill.title}
                      </Link>

                      {samples.length > 0 && (
                        <ul className="portfolioNavNestedDropdown">
                          {samples.map((sample) => (
                            <li key={sample.id}>
                              <Link to={sample.path ?? '#'}>
                                {sample.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
