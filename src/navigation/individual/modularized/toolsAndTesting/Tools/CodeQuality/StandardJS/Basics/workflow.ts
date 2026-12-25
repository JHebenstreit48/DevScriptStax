import type { Subpage } from '@/types/navigation';

const Workflow: Subpage = {
  name: 'Workflow',
  subpages: [
    {
      name: 'Fix & CI',
      path: '/standardjs/basics/workflow/fix-and-ci',
    },
    {
      name: 'Monorepos',
      path: '/standardjs/basics/workflow/monorepos',
    },
  ],
};

export default Workflow;
