import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'High Availability & Multi-Region',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/architecture/high-availability',
    },
    {
      name: 'ACK (Kubernetes)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/architecture/ack-kubernetes',
    },
  ],
};

export default Architecture;
