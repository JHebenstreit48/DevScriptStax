import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment & CI/CD',
  subpages: [
    {
      name: 'Cloud Build',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/deployment/cloud-build',
    },
    {
      name: 'Artifact Registry',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/deployment/artifact-registry',
    },
  ],
};

export default Deployment;
