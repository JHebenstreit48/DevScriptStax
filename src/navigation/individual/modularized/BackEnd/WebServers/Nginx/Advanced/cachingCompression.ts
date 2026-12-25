import type { Subpage } from '@/types/navigation';

const CachingCompression: Subpage = {
  name: 'Caching & Compression',
  subpages: [
    {
      name: 'Caching Overview',
      path: '/nginx/advanced/caching-compression/caching-overview',
    },
    {
      name: 'FastCGI Cache',
      path: '/nginx/advanced/caching-compression/fastcgi-cache',
    },
    {
      name: 'Gzip & Brotli',
      path: '/nginx/advanced/caching-compression/gzip-brotli',
    },
    {
      name: 'Cache Performance',
      path: '/nginx/advanced/caching-compression/cache-performance',
    },
  ],
};

export default CachingCompression;
