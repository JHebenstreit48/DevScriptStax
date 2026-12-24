import type { Subpage } from '@/types/navigation';

const Workflow: Subpage = {
  name: 'Workflow',
  subpages: [
    {
      name: '.env.example',
      path: '/environment/tools/workflow/dotenv-example',
    },
    {
      name: 'Local Overrides',
      path: '/environment/tools/workflow/local-overrides',
    },
  ],
};

export default Workflow;
