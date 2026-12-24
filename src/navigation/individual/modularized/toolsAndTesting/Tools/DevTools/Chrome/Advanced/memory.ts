import type { Subpage } from '@/types/navigation';

const Memory: Subpage = {
  name: 'Memory',
  subpages: [
    {
      name: 'Heap & Leaks',
      path: '/chrome-devtools/advanced/memory/heap-and-leaks',
    },
    {
      name: 'Allocation Timeline',
      path: '/chrome-devtools/advanced/memory/allocation-timeline',
    },
  ],
};

export default Memory;
