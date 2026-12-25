import type { Subpage } from '@/types/navigation';

const PerformanceCaching: Subpage = {
  name: 'Performance & Caching',
  subpages: [
    {
      name: 'Caching',
      path: '/frameworks/ruby-on-rails/advanced/performance-caching/caching',
    },
    {
      name: 'ETags & Conditional GET',
      path: '/frameworks/ruby-on-rails/advanced/performance-caching/etags-conditional',
    },
  ],
};

export default PerformanceCaching;
