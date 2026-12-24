import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Virtual Servers',
      path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/virtual-servers',
    },
    {
      name: 'Cloud Object Storage',
      path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/cloud-object-storage',
    },
    {
      name: 'IBM Db2',
      path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/ibm-db2',
    },
  ],
};

export default CoreServices;
