import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment',
  subpages: [
    {
      name: 'Single vs Split Origin',
      path: '/mern/basics/deployment/single-vs-split-origin',
    },
    {
      name: 'Prod Env & Secrets',
      path: '/mern/basics/deployment/prod-env-and-secrets',
    },
  ],
};

export default Deployment;
