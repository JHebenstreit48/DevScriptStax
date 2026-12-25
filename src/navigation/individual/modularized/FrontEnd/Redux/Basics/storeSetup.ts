import type { Subpage } from '@/types/navigation';

const StoreSetup: Subpage = {
  name: 'Store Setup',
  subpages: [
    {
      name: 'configureStore',
      path: '/redux/basics/store-setup/configure-store',
    },
    {
      name: 'Slices (createSlice)',
      path: '/redux/basics/store-setup/slices',
    },
  ],
};

export default StoreSetup;
