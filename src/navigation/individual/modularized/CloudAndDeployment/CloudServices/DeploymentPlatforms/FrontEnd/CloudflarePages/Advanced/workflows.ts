import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'Deploy Hooks',
      path: '/cloudflare-pages/advanced/workflows/deploy-hooks',
    },
    {
      name: 'Monorepos',
      path: '/cloudflare-pages/advanced/workflows/monorepos',
    },
  ],
};

export default Workflows;
