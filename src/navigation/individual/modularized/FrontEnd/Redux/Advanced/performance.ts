import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Avoiding Re-renders',
      path: '/redux/advanced/performance/avoiding-re-renders',
    },
    {
      name: 'Batching & Subscriptions',
      path: '/redux/advanced/performance/batching-and-subscriptions',
    },
    {
      name: 'Immutable Updates at Scale',
      path: '/redux/advanced/performance/immutable-updates-at-scale',
    },
  ],
};

export default Performance;
