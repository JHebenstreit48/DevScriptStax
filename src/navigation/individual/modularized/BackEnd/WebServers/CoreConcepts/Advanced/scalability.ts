import type { Subpage } from '@/types/navigation';

const Scalability: Subpage = {
  name: 'Scalability',
  subpages: [
    {
      name: 'Intro to Load Balancing',
      path: '/servers-general/advanced/scalability/intro-to-load-balancing',
    },
    {
      name: 'Load Balancer Types',
      path: '/servers-general/advanced/scalability/load-balancer-types',
    },
    {
      name: 'Horizontal vs Vertical Scaling',
      path: '/servers-general/advanced/scalability/horizontal-vs-vertical-scaling',
    },
    {
      name: 'High Availability Patterns',
      path: '/servers-general/advanced/scalability/high-availability-patterns',
    },
    {
      name: 'Auto-Scaling Strategies',
      path: '/servers-general/advanced/scalability/auto-scaling-strategies',
    },
  ],
};

export default Scalability;
