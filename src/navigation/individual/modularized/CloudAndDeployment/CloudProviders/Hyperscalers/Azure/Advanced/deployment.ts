import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment & CI/CD',
  subpages: [
    {
      name: 'Azure DevOps Pipelines',
      path: '/cloud-providers/hyperscalers/azure/advanced/deployment/devops-pipelines',
    },
    {
      name: 'Azure Container Registry',
      path: '/cloud-providers/hyperscalers/azure/advanced/deployment/container-registry',
    },
  ],
};

export default Deployment;
