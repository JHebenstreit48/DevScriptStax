import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Instances (Compute)',
      path: '/cloud-providers/vps/scaleway/basics/core-services/instances',
    },
    {
      name: 'Object Storage',
      path: '/cloud-providers/vps/scaleway/basics/core-services/object-storage',
    },
    {
      name: 'Managed Databases',
      path: '/cloud-providers/vps/scaleway/basics/core-services/managed-databases',
    },
  ],
};

export default CoreServices;
