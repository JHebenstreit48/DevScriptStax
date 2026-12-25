import type { Subpage } from '@/types/navigation';

const Usage: Subpage = {
  name: 'Usage & Scripts',
  subpages: [
    {
      name: 'Add / Remove / Update',
      path: '/tools/package-management/pnpm/basics/usage/add-remove-update',
    },
    {
      name: 'Run Scripts',
      path: '/tools/package-management/pnpm/basics/usage/scripts',
    },
  ],
};

export default Usage;
