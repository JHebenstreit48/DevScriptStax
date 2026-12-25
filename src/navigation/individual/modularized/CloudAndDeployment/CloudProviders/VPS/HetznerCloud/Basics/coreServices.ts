import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Servers (Compute)',
      path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/servers',
    },
    {
      name: 'Volumes (Block Storage)',
      path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/volumes',
    },
    {
      name: 'Object Storage',
      path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/object-storage',
    },
  ],
};

export default CoreServices;
