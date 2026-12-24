import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Compression & ETag',
      path: '/frameworks/koa/advanced/performance/compression-etag',
    },
    {
      name: 'Static Cache Control',
      path: '/frameworks/koa/advanced/performance/static-cache-control',
    },
  ],
};

export default Performance;
