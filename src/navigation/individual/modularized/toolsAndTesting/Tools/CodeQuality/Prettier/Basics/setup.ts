import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/prettier/basics/setup/install-init',
    },
    {
      name: 'Config Files',
      path: '/prettier/basics/setup/config-files',
    },
  ],
};

export default Setup;
