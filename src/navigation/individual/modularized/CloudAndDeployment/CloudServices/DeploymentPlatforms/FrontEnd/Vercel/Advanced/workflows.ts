import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'Deploy Hooks',
      path: '/vercel/advanced/workflows/deploy-hooks',
    },
    {
      name: 'Git Integrations',
      path: '/vercel/advanced/workflows/git-integrations',
    },
  ],
};

export default Workflows;
