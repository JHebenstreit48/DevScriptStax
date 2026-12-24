import type { Subpage } from '@/types/navigation';

const Billing: Subpage = {
  name: 'Billing',
  subpages: [
    {
      name: 'Cost Management & Budgets',
      path: '/cloud-providers/hyperscalers/azure/basics/billing/cost-management-and-budgets',
    },
    {
      name: 'Pricing Calculator',
      path: '/cloud-providers/hyperscalers/azure/basics/billing/pricing-calculator',
    },
  ],
};

export default Billing;
