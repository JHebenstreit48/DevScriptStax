import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment Patterns',
  subpages: [
    {
      name: 'Cloud-Init & Server Automation',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/deployment/cloud-init',
    },
    {
      name: 'Snapshots & Backups',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/deployment/snapshots-and-backups',
    },
  ],
};

export default Deployment;
