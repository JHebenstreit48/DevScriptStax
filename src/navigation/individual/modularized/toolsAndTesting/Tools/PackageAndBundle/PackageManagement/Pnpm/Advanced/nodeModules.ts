import type { Subpage } from '@/types/navigation';

const NodeModules: Subpage = {
  name: 'Node Modules Layout',
  subpages: [
    {
      name: 'Symlinked Structure',
      path: '/tools/package-management/pnpm/advanced/node-modules/symlinked-structure',
    },
    {
      name: 'Hoisting Options',
      path: '/tools/package-management/pnpm/advanced/node-modules/hoisting',
    },
  ],
};

export default NodeModules;
