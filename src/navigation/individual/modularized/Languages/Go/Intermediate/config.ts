import type { Subpage } from '@/types/navigation';

const Config: Subpage = {
  name: 'Config (Go)',
  subpages: [
    {
      name: 'Env Vars (os, flag)',
      path: '/go/intermediate/config/env-vars',
    },
    {
      name: 'Config Files (viper)',
      path: '/go/intermediate/config/config-files',
    },
  ],
};

export default Config;
