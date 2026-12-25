import type { Subpage } from '@/types/navigation';

const Configuration: Subpage = {
  name: 'Configuration',
  subpages: [
    {
      name: 'Basic Configuration',
      path: '/nginx/basics/configuration/basic-configuration',
    },
    {
      name: 'Server Blocks',
      path: '/nginx/basics/configuration/server-blocks',
    },
    {
      name: 'Custom Error Pages',
      path: '/nginx/basics/configuration/custom-error-pages',
    },
  ],
};

export default Configuration;
