import type { Subpage } from '@/types/navigation';

const CoreServices: Subpage = {
  name: 'Core Services',
  subpages: [
    {
      name: 'Droplets (Compute)',
      path: '/cloud-providers/vps/digitalocean/basics/core-services/droplets',
    },
    {
      name: 'Spaces (Object Storage)',
      path: '/cloud-providers/vps/digitalocean/basics/core-services/spaces',
    },
    {
      name: 'Managed Databases',
      path: '/cloud-providers/vps/digitalocean/basics/core-services/managed-databases',
    },
  ],
};

export default CoreServices;
