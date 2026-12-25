import type { Subpage } from '@/types/navigation';

const PerformanceCaching: Subpage = {
  name: 'Performance & Caching',
  subpages: [
    {
      name: 'Image CDN & Optimization',
      path: '/netlify/advanced/performance-caching/image-optimization',
    },
    {
      name: 'Caching Strategies',
      path: '/netlify/advanced/performance-caching/caching-strategies',
    },
  ],
};

export default PerformanceCaching;
