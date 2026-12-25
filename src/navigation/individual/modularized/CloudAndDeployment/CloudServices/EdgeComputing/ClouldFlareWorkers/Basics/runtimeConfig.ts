import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'Workers Runtime',
      path: '/cloudflare-workers/basics/runtime-config/workers-runtime',
    },
    {
      name: 'Env Vars (Workers)',
      path: '/cloudflare-workers/basics/runtime-config/env-vars-workers',
    },
  ],
};

export default RuntimeConfig;
