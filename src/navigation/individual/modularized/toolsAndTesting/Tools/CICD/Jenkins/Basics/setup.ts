import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Installing & Setting Up Jenkins',
      path: '/ci-cd/jenkins/basics/setup/install',
    },
    {
      name: 'Initial Configuration',
      path: '/ci-cd/jenkins/basics/setup/config',
    },
  ],
};

export default Setup;
