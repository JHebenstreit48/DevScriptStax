import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Limits & Quotas',
      path: '/fastly-compute/advanced/cost-scaling/limits-quotas',
    },
    {
      name: 'Cost Controls',
      path: '/fastly-compute/advanced/cost-scaling/cost-controls',
    },
  ],
};

export default CostScaling;
