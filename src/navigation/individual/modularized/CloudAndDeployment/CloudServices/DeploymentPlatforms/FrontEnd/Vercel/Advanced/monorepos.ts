import type { Subpage } from '@/types/navigation';

const Monorepos: Subpage = {
  name: 'Monorepos',
  subpages: [
    {
      name: 'Repo Layouts',
      path: '/vercel/advanced/monorepos/repo-layouts',
    },
    {
      name: 'Turborepo',
      path: '/vercel/advanced/monorepos/turborepo',
    },
  ],
};

export default Monorepos;
