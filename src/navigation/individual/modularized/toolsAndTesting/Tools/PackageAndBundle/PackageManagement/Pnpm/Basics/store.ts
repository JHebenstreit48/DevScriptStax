import type { Subpage } from '@/types/navigation';

const Store: Subpage = {
  name: 'Store Basics',
  subpages: [
    {
      name: 'Global Store',
      path: '/tools/package-management/pnpm/basics/store/global-store',
    },
    {
      name: 'Prune & Clean',
      path: '/tools/package-management/pnpm/basics/store/prune-clean',
    },
  ],
};

export default Store;
