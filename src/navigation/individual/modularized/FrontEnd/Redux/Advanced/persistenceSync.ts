import type { Subpage } from '@/types/navigation';

const PersistenceSync: Subpage = {
  name: 'Persistence & Sync',
  subpages: [
    {
      name: 'redux-persist',
      path: '/redux/advanced/persistence-sync/redux-persist',
    },
    {
      name: 'Cross-Tab Sync',
      path: '/redux/advanced/persistence-sync/cross-tab-sync',
    },
  ],
};

export default PersistenceSync;
