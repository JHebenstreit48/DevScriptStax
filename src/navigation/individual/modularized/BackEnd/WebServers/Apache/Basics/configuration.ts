import type { Subpage } from '@/types/navigation';

const Configuration: Subpage = {
  name: 'Configuration',
  subpages: [
    {
      name: 'Basic Configuration',
      path: '/apache/basics/configuration/basic-configuration',
    },
    {
      name: 'Virtual Hosts',
      path: '/apache/basics/configuration/virtual-hosts',
    },
    {
      name: '.htaccess Guide',
      path: '/apache/basics/configuration/htaccess-guide',
    },
  ],
};

export default Configuration;
