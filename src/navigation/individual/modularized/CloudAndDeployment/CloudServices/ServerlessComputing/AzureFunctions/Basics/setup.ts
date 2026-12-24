import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Azure CLI & Auth',
      path: '/azure-functions/basics/setup/azure-cli-auth',
    },
    {
      name: 'First Function',
      path: '/azure-functions/basics/setup/first-function',
    },
  ],
};

export default Setup;
