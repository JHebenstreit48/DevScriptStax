import type { Subpage } from '@/types/navigation';

const Memory: Subpage = {
  name: 'Memory',
  subpages: [
    {
      name: 'Allocations & Leaks',
      path: '/safari-web-inspector/advanced/memory/allocations-and-leaks',
    },
    {
      name: 'JS Samples',
      path: '/safari-web-inspector/advanced/memory/js-samples',
    },
  ],
};

export default Memory;
