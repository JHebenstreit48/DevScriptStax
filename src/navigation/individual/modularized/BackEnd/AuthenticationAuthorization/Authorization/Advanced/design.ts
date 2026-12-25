import type { Subpage } from '@/types/navigation';

const Design: Subpage = {
  name: 'Systems & Design',
  subpages: [
    {
      name: 'Microservices',
      path: '/authorization/advanced/design/microservices',
    },
    {
      name: 'SSO / Federation',
      path: '/authorization/advanced/design/sso',
    },
    {
      name: 'Custom Providers',
      path: '/authorization/advanced/design/custom',
    },
    {
      name: 'Scaling Systems',
      path: '/authorization/advanced/design/scaling',
    },
  ],
};

export default Design;
