import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'Runtimes',
      path: '/firebase-functions/basics/runtime-config/runtimes',
    },
    {
      name: 'Env & Secrets',
      path: '/firebase-functions/basics/runtime-config/env-secrets',
    },
  ],
};

export default RuntimeConfig;
