import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces Deep Dive',
  subpages: [
    {
      name: 'Protocols & Linking',
      path: '/tools/package-management/yarn/advanced/workspaces/protocols-linking',
    },
    {
      name: 'Hoisting & Constraints',
      path: '/tools/package-management/yarn/advanced/workspaces/hoisting-constraints',
    },
  ],
};

export default Workspaces;
