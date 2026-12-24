import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Wrangler & Auth',
      path: '/cloudflare-workers/basics/setup/wrangler-auth',
    },
    {
      name: 'Init Project',
      path: '/cloudflare-workers/basics/setup/init-project',
    },
  ],
};

export default Setup;
