import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Init',
      path: '/aws-sam/basics/setup/install-init',
    },
    {
      name: 'Credentials',
      path: '/aws-sam/basics/setup/credentials',
    },
  ],
};

export default Setup;
