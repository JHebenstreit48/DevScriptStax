import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/tools/bundling/webpack/basics/setup/install-init',
    },
    {
      name: 'webpack.config.js',
      path: '/tools/bundling/webpack/basics/setup/config',
    },
  ],
};

export default Setup;
