import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Create Account',
      path: '/railway/basics/setup/create-account',
    },
    {
      name: 'New Project & Deploy',
      path: '/railway/basics/setup/new-project-deploy',
    },
  ],
};

export default Setup;
