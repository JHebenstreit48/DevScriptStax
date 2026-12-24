import type { Subpage } from '@/types/navigation';

const Scaling: Subpage = {
  name: 'Scaling',
  subpages: [
    {
      name: 'Autoscale Basics',
      path: '/railway/advanced/scaling/autoscale-basics',
    },
    {
      name: 'Health Checks',
      path: '/railway/advanced/scaling/health-checks',
    },
  ],
};

export default Scaling;
