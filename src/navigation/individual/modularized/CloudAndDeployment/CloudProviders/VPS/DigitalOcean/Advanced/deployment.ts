import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment',
  subpages: [
    {
      name: 'App Platform',
      path: '/cloud-providers/vps/digitalocean/advanced/deployment/app-platform',
    },
    {
      name: 'Functions (Serverless)',
      path: '/cloud-providers/vps/digitalocean/advanced/deployment/functions-serverless',
    },
  ],
};

export default Deployment;
