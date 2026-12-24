import type { Subpage } from '@/types/navigation';

const Tooling: Subpage = {
  name: 'Tooling',
  subpages: [
    {
      name: 'Codegen',
      path: '/apollo/client/advanced/tooling/codegen',
    },
    {
      name: 'DevTools',
      path: '/apollo/client/advanced/tooling/devtools',
    },
  ],
};

export default Tooling;
