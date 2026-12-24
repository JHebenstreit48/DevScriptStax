import type { Subpage } from '@/types/navigation';

const CacheHints: Subpage = {
  name: 'Cache & Hints',
  subpages: [
    {
      name: 'Cache Hints',
      path: '/apollo/server/advanced/cache-hints/cache-hints',
    },
    {
      name: 'Response Cache',
      path: '/apollo/server/advanced/cache-hints/response-cache',
    },
  ],
};

export default CacheHints;
