import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/tools/package-management/pnpm/basics/setup/install-init',
    },
    {
      name: 'Config & Store',
      path: '/tools/package-management/pnpm/basics/setup/config-store',
    },
  ],
};

export default Setup;
