import type { Subpage } from '@/types/navigation';

const CostQuotas: Subpage = {
  name: 'Cost & Quotas',
  subpages: [
    {
      name: 'Budgets & Quotas',
      path: '/firebase-functions/advanced/cost-quotas/budgets-quotas',
    },
    {
      name: 'Optimization',
      path: '/firebase-functions/advanced/cost-quotas/optimization',
    },
  ],
};

export default CostQuotas;
