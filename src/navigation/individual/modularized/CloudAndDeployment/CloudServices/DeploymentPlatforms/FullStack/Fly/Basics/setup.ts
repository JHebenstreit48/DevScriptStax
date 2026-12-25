import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install flyctl',
      path: '/fly/basics/setup/install-flyctl',
    },
    {
      name: 'Launch App',
      path: '/fly/basics/setup/launch-app',
    },
  ],
};

export default Setup;
