import type { Subpage } from '@/types/navigation';

const Monorepos: Subpage = {
  name: 'Monorepos',
  subpages: [
    {
      name: 'Root Config',
      path: '/prettier/advanced/monorepos/root-config',
    },
    {
      name: 'Project Overrides',
      path: '/prettier/advanced/monorepos/project-overrides',
    },
  ],
};

export default Monorepos;
