import type { Subpage } from '@/types/navigation';

const Kubernetes: Subpage = {
  name: 'Kubernetes & Containers',
  subpages: [
    {
      name: 'DOKS (Kubernetes)',
      path: '/cloud-providers/vps/digitalocean/advanced/kubernetes/doks',
    },
    {
      name: 'Container Registry',
      path: '/cloud-providers/vps/digitalocean/advanced/kubernetes/container-registry',
    },
  ],
};

export default Kubernetes;
