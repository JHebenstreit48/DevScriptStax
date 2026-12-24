import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Linodes (Compute)',
      path: '/cloud-providers/vps/linode/basics/core-services/linodes',
    },
    {
      name: 'Object Storage',
      path: '/cloud-providers/vps/linode/basics/core-services/object-storage',
    },
    {
      name: 'Managed Databases',
      path: '/cloud-providers/vps/linode/basics/core-services/managed-databases',
    },
  ],
};

export default CoreServices;
