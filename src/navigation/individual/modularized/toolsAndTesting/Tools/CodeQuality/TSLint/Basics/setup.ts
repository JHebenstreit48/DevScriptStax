import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/tslint/basics/setup/install-init',
    },
    {
      name: 'tslint.json',
      path: '/tslint/basics/setup/tslint-json',
    },
  ],
};

export default Setup;
