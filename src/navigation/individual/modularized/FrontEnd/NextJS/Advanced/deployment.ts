import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment',
  subpages: [
    {
      name: 'Vercel',
      path: '/nextjs/deployment/vercel',
    },
    {
      name: 'Custom Platforms',
      path: '/nextjs/deployment/custom-platforms',
    },
  ],
};

export default Deployment;
