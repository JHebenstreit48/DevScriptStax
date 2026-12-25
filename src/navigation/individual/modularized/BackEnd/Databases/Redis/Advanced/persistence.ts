import type { Subpage } from '@/types/navigation';

const Persistence: Subpage = {
  name: 'Persistence',
  subpages: [
    {
      name: 'RDB Snapshotting',
      path: '/redis/advanced/persistence/rdb-snapshotting',
    },
    {
      name: 'AOF',
      path: '/redis/advanced/persistence/aof',
    },
    {
      name: 'Hybrid & Tuning',
      path: '/redis/advanced/persistence/hybrid-and-tuning',
    },
  ],
};

export default Persistence;
