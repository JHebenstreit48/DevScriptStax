import type { Subpage } from '@/types/navigation';

const Billing: Subpage = {
  name: 'Billing & Support',
  subpages: [
    {
      name: 'Cost Explorer & Budgets',
      path: '/cloud-providers/hyperscalers/aws/basics/billing/cost-explorer-and-budgets',
    },
    {
      name: 'Support Plans',
      path: '/cloud-providers/hyperscalers/aws/basics/billing/support-plans',
    },
  ],
};

export default Billing;
