import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Image Performance (loading / decoding / fetchpriority)',
      path: '/front-end/html/images/advanced/performance/image-performance',
    },
    {
      name: 'Preloading LCP Images',
      path: '/front-end/html/images/advanced/performance/preloading-lcp',
    },
    {
      name: 'Optimization Pipeline',
      path: '/front-end/html/images/advanced/performance/optimization-pipeline',
    },
  ],
};

export default Performance;
