import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Install CLI',
      path: '/serverless-framework/basics/setup/install-cli',
    },
    {
      name: 'Credentials',
      path: '/serverless-framework/basics/setup/credentials',
    },
  ],
};

export default Setup;
