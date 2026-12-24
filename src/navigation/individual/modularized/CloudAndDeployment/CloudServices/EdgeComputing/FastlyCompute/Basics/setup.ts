import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Fastly CLI & Auth',
      path: '/fastly-compute/basics/setup/fastly-cli-auth',
    },
    {
      name: 'Service Setup',
      path: '/fastly-compute/basics/setup/service-setup',
    },
  ],
};

export default Setup;
