import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'Runtimes',
      path: '/aws-lambda/basics/runtime-config/runtimes',
    },
    {
      name: 'Env Vars (Lambda)',
      path: '/aws-lambda/basics/runtime-config/env-vars-lambda',
    },
  ],
};

export default RuntimeConfig;
