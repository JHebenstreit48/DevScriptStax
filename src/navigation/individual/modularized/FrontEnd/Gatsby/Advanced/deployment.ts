import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment',
  subpages: [
    {
      name: 'Hosting Options',
      path: '/gatsby/advanced/deployment/hosting-options',
    },
    {
      name: 'Build & Deploy',
      path: '/gatsby/advanced/deployment/build-and-deploy',
    },
    {
      name: 'Preview & Env Vars',
      path: '/gatsby/advanced/deployment/preview-and-env-vars',
    },
  ],
};

export default Deployment;
