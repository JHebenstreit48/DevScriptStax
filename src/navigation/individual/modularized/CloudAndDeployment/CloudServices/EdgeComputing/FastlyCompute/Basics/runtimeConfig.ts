import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'Languages & SDKs',
      path: '/fastly-compute/basics/runtime-config/languages-sdks',
    },
    {
      name: 'Env & Secrets',
      path: '/fastly-compute/basics/runtime-config/env-secrets',
    },
  ],
};

export default RuntimeConfig;
