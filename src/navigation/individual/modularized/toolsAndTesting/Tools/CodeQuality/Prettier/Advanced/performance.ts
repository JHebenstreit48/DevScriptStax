import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Large Repos',
      path: '/prettier/advanced/performance/large-repos',
    },
    {
      name: 'CI Formatting',
      path: '/prettier/advanced/performance/ci-formatting',
    },
  ],
};

export default Performance;
