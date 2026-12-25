import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Cache Rules',
      path: '/cloudflare-pages/advanced/performance/cache-rules',
    },
    {
      name: 'Image Resizing',
      path: '/cloudflare-pages/advanced/performance/image-resizing',
    },
  ],
};

export default Performance;
