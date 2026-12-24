import type { Subpage } from '@/types/navigation';

const WorkingWithData: Subpage = {
  name: 'Working With Data',
  subpages: [
    {
      name: 'Keys & Expiration',
      path: '/redis/basics/working-with-data/keys-and-expiration',
    },
    {
      name: 'SCAN & Patterns',
      path: '/redis/basics/working-with-data/scan-and-patterns',
    },
    {
      name: 'Pipelining Basics',
      path: '/redis/basics/working-with-data/pipelining-basics',
    },
  ],
};

export default WorkingWithData;
