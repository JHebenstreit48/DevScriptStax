import type { Subpage } from '@/types/navigation';

const ConfigPlugins: Subpage = {
  name: 'Config & Plugins',
  subpages: [
    {
      name: 'gatsby-config.js',
      path: '/gatsby/basics/config-plugins/gatsby-config',
    },
    {
      name: 'Using Plugins',
      path: '/gatsby/basics/config-plugins/using-plugins',
    },
  ],
};

export default ConfigPlugins;
