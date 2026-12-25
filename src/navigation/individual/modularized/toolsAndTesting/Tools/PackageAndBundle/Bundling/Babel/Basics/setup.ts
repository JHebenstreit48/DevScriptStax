import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & CLI',
      path: '/tools/bundling/babel/basics/setup/install-cli',
    },
    {
      name: 'Config (.babelrc)',
      path: '/tools/bundling/babel/basics/setup/config',
    },
  ],
};

export default Setup;
