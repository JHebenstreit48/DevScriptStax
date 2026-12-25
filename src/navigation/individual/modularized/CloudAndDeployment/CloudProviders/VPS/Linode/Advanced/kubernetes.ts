import type { Subpage } from '@/types/navigation';

const Kubernetes: Subpage = {
  name: 'Kubernetes & Containers',
  subpages: [
    {
      name: 'LKE (Kubernetes Engine)',
      path: '/cloud-providers/vps/linode/advanced/kubernetes/lke',
    },
    {
      name: 'Docker on Linode',
      path: '/cloud-providers/vps/linode/advanced/kubernetes/docker-on-linode',
    },
  ],
};

export default Kubernetes;
