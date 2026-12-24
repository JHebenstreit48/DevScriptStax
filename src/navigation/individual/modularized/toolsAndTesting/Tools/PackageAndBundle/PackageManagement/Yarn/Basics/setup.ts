import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/tools/package-management/yarn/basics/setup/install-init',
    },
    {
      name: 'Config (.yarnrc*)',
      path: '/tools/package-management/yarn/basics/setup/config',
    },
  ],
};

export default Setup;
