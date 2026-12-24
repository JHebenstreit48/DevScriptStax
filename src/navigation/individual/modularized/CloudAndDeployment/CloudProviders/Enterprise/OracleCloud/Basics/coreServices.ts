import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Compute Instances',
      path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/compute-instances',
    },
    {
      name: 'Object Storage',
      path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/object-storage',
    },
    {
      name: 'Autonomous Database',
      path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/autonomous-database',
    },
  ],
};

export default CoreServices;
