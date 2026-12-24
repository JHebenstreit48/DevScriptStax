import type { Subpage } from '@/types/navigation';

const Workflow: Subpage = {
  name: 'Workflow',
  subpages: [
    {
      name: 'CLI Usage',
      path: '/tslint/basics/workflow/cli-usage',
    },
    {
      name: 'Editor Integration',
      path: '/tslint/basics/workflow/editor-integration',
    },
  ],
};

export default Workflow;
