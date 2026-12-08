
const fs = require('node:fs/promises');
const path = require('node:path');
const YAML = require('yaml');

module.exports = function portfolioDataPlugin(context) {
  return {
    name: 'portfolio-data',

    async loadContent() {
      const filePath = path.join(
        context.siteDir,
        'static',
        'data',
        'portfolio.yaml',
      );

      const fileContents = await fs.readFile(filePath, 'utf8');
      const data = YAML.parse(fileContents);

      if (!data || !Array.isArray(data.items)) {
        throw new Error(
          'portfolio.yaml must contain an items array.',
        );
      }

      return data;
    },

    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);

      content.items.forEach((item) => {
        if (item.itemType === 'skillCategory') {
          actions.addRoute({
            path: item.path,
            component: '@site/src/pages/PortfolioCategory/index.tsx',
          });
        }

        if (item.itemType === 'skill') {
          actions.addRoute({
            path: item.path,
            component: '@site/src/pages/PortfolioSkill/index.tsx',
          });
        }

        if (item.itemType === 'workSample') {
          actions.addRoute({
            path: item.path,
            component: '@site/src/pages/PortfolioWorkSample/index.tsx',
          });
        }
      });
    },
  };
};
