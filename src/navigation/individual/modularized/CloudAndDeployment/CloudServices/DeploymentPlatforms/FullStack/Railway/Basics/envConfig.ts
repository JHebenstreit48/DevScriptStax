import type { Subpage } from '@/types/navigation';

const EnvConfig: Subpage = {
  name: 'Env & Config',
  subpages: [
    {
      name: 'Env Vars (Railway)',
      path: '/railway/basics/env-config/env-vars-railway',
    },
    {
      name: 'Service Vars',
      path: '/railway/basics/env-config/service-vars',
    },
  ],
};

export default EnvConfig;
