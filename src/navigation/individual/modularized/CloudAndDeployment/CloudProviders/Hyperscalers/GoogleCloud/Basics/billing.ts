import type { Subpage } from '@/types/navigation';

const Billing: Subpage = {
  name: 'Billing',
  subpages: [
    {
      name: 'Billing Accounts & Budgets',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/billing/accounts-and-budgets',
    },
    {
      name: 'Cost Management Tools',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/billing/cost-management-tools',
    },
  ],
};

export default Billing;
