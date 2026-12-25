import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'High Availability & Availability Zones',
      path: '/cloud-providers/hyperscalers/azure/advanced/architecture/high-availability',
    },
    {
      name: 'Azure Functions & Serverless',
      path: '/cloud-providers/hyperscalers/azure/advanced/architecture/functions-and-serverless',
    },
    {
      name: 'AKS (Kubernetes Service)',
      path: '/cloud-providers/hyperscalers/azure/advanced/architecture/aks',
    },
  ],
};

export default Architecture;
