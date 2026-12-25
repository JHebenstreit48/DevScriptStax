import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'High Availability & Load Balancing',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/high-availability',
    },
    {
      name: 'Cloud Run & Serverless',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/cloud-run-and-serverless',
    },
    {
      name: 'GKE (Kubernetes Engine)',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/gke',
    },
  ],
};

export default Architecture;
