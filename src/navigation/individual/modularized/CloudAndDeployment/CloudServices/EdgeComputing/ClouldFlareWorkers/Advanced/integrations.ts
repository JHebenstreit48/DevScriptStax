import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'Pages Integration',
      path: '/cloudflare-workers/advanced/integrations/pages-integration',
    },
    {
      name: 'R2 & D1',
      path: '/cloudflare-workers/advanced/integrations/r2-d1',
    },
  ],
};

export default Integrations;
