import type { Subpage } from '@/types/navigation';

const RuntimeConfig: Subpage = {
  name: 'Runtime & Config',
  subpages: [
    {
      name: 'JS Runtime & APIs',
      path: '/akamai-edgeworkers/basics/runtime-config/js-runtime-apis',
    },
    {
      name: 'Env & Secrets',
      path: '/akamai-edgeworkers/basics/runtime-config/env-secrets',
    },
  ],
};

export default RuntimeConfig;
