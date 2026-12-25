import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install & Bootstrap',
      path: '/aws-cdk/basics/setup/install-bootstrap',
    },
    {
      name: 'Project Init',
      path: '/aws-cdk/basics/setup/project-init',
    },
  ],
};

export default Setup;
