import type { Subpage } from '@/types/navigation';

const Kubernetes: Subpage = {
  name: 'Kubernetes & Containers',
  subpages: [
    {
      name: 'Kapsule (Kubernetes)',
      path: '/cloud-providers/vps/scaleway/advanced/kubernetes/kapsule',
    },
    {
      name: 'Container Registry',
      path: '/cloud-providers/vps/scaleway/advanced/kubernetes/container-registry',
    },
  ],
};

export default Kubernetes;
