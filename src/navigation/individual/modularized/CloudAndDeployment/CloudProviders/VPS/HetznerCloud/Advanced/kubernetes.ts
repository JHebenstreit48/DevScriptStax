import type { Subpage } from '@/types/navigation';

const Kubernetes: Subpage = {
  name: 'Kubernetes & Containers',
  subpages: [
    {
      name: 'hcloud-k8s (Self-Managed K8s)',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/kubernetes/hcloud-k8s',
    },
    {
      name: 'Docker on Hetzner',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/kubernetes/docker-on-hetzner',
    },
  ],
};

export default Kubernetes;
