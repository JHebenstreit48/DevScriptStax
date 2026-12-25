import type { Subpage } from '@/types/navigation';

const Advanced: Subpage = {
  name: 'Advanced Features',
  subpages: [
    {
      name: 'Incremental Static Regeneration (ISR)',
      path: '/nextjs/advanced/isr',
    },
    {
      name: 'Image Optimization',
      path: '/nextjs/advanced/image-optimization',
    },
    {
      name: 'API Integrations',
      path: '/nextjs/advanced/api-integrations',
    },
    {
      name: 'Custom Server',
      path: '/nextjs/advanced/custom-server',
    },
  ],
};

export default Advanced;
