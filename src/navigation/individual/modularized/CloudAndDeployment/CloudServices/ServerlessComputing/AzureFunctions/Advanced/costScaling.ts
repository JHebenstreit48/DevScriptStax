import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Plans & Budgets',
      path: '/azure-functions/advanced/cost-scaling/plans-budgets',
    },
    {
      name: 'Scaling Controls',
      path: '/azure-functions/advanced/cost-scaling/scaling-controls',
    },
  ],
};

export default CostScaling;
