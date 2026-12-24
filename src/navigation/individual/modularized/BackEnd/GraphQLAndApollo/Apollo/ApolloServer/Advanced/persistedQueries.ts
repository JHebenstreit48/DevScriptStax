import type { Subpage } from '@/types/navigation';

const PersistedQueries: Subpage = {
  name: 'Persisted Queries',
  subpages: [
    {
      name: 'APQ Setup',
      path: '/apollo/server/advanced/persisted-queries/apq-setup',
    },
    {
      name: 'CDN Strategy',
      path: '/apollo/server/advanced/persisted-queries/cdn-strategy',
    },
  ],
};

export default PersistedQueries;
