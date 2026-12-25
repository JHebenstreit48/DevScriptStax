import type { Subpage } from '@/types/navigation';

const ScalingReliability: Subpage = {
  name: 'Scaling & Reliability',
  subpages: [
    {
      name: 'Scaling',
      path: '/render/advanced/scaling-reliability/scaling',
    },
    {
      name: 'Health Checks & Zero-Downtime',
      path: '/render/advanced/scaling-reliability/health-and-zero-downtime',
    },
  ],
};

export default ScalingReliability;
