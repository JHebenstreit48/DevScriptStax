import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Akamai CLI & Auth',
      path: '/akamai-edgeworkers/basics/setup/akamai-cli-auth',
    },
    {
      name: 'Init Project',
      path: '/akamai-edgeworkers/basics/setup/init-project',
    },
  ],
};

export default Setup;
