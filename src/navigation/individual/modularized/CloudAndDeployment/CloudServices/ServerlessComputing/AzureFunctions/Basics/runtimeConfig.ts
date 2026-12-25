import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'Runtimes',
      path: '/azure-functions/basics/runtime-config/runtimes',
    },
    {
      name: 'Env Vars (Functions)',
      path: '/azure-functions/basics/runtime-config/env-vars-functions',
    },
  ],
};

export default RuntimeConfig;
