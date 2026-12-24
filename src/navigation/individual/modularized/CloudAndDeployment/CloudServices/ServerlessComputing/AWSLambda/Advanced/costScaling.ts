import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Cost Optimization',
      path: '/aws-lambda/advanced/cost-scaling/cost-optimization',
    },
    {
      name: 'Scaling Controls',
      path: '/aws-lambda/advanced/cost-scaling/scaling-controls',
    },
  ],
};

export default CostScaling;
