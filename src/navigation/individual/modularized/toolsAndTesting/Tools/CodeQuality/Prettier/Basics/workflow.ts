import type { Subpage } from '@/types/navigation';

const Workflow: Subpage = {
  name: 'Workflow',
  subpages: [
    {
      name: 'Fix on Save',
      path: '/prettier/basics/workflow/fix-on-save',
    },
    {
      name: 'Ignore & Overrides',
      path: '/prettier/basics/workflow/ignore-overrides',
    },
  ],
};

export default Workflow;
