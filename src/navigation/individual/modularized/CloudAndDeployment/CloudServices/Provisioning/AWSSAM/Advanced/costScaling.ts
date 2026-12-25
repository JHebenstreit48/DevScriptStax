import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Optimization',
      path: '/aws-sam/advanced/cost-scaling/optimization',
    },
    {
      name: 'Quotas & Limits',
      path: '/aws-sam/advanced/cost-scaling/quotas-limits',
    },
  ],
};

export default CostScaling;
