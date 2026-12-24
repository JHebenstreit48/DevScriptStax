import type { Subpage } from '@/types/navigation';

const DataStructures: Subpage = {
  name: 'Data Structures',
  subpages: [
    {
      name: 'Strings',
      path: '/redis/basics/data-structures/strings',
    },
    {
      name: 'Lists',
      path: '/redis/basics/data-structures/lists',
    },
    {
      name: 'Sets & Sorted Sets',
      path: '/redis/basics/data-structures/sets-and-sorted-sets',
    },
    {
      name: 'Hashes & Bitmaps',
      path: '/redis/basics/data-structures/hashes-and-bitmaps',
    },
    {
      name: 'HyperLogLog & Streams',
      path: '/redis/basics/data-structures/hyperloglog-and-streams',
    },
  ],
};

export default DataStructures;
