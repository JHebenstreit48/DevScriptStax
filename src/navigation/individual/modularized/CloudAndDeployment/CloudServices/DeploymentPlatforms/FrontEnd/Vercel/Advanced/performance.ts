import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Image Optimization',
      path: '/vercel/advanced/performance/image-optimization',
    },
    {
      name: 'Caching Strategies',
      path: '/vercel/advanced/performance/caching-strategies',
    },
  ],
};

export default Performance;
