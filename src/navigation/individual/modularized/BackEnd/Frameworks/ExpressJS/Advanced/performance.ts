import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Compression & ETag',
      path: '/frameworks/express/advanced/performance/compression-etag',
    },
    {
      name: 'Static Cache Control',
      path: '/frameworks/express/advanced/performance/static-cache-control',
    },
    {
      name: 'Router Splitting',
      path: '/frameworks/express/advanced/performance/router-splitting',
    },
  ],
};

export default Performance;
