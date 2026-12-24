import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'N+1 and DataLoader Pattern',
      path: '/graphql/advanced/performance/n-plus-one-dataloader',
    },
    {
      name: 'Caching Concepts',
      path: '/graphql/advanced/performance/caching-concepts',
    },
  ],
};

export default Performance;
