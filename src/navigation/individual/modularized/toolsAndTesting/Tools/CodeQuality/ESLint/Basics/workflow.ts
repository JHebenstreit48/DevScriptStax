import type { Subpage } from '@/types/navigation';

const Workflow: Subpage = {
  name: 'Workflow',
  subpages: [
    {
      name: 'Fix & Ignore',
      path: '/eslint/basics/workflow/fix-ignore',
    },
    {
      name: 'ESLint + Prettier',
      path: '/eslint/basics/workflow/eslint-prettier',
    },
  ],
};

export default Workflow;
