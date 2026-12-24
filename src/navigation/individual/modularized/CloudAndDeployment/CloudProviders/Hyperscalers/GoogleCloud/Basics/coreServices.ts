import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Compute Engine',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/compute-engine',
    },
    {
      name: 'Cloud Storage',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/cloud-storage',
    },
    {
      name: 'Cloud SQL',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/cloud-sql',
    },
    {
      name: 'VPC & Networking',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/vpc-and-networking',
    },
  ],
};

export default CoreServices;
