import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CostExplorerAndBudgets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/billing/costExplorerAndBudgets'));
const SupportPlans = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/billing/supportPlans'));

const Billing: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/basics/billing/cost-explorer-and-budgets',
    element: <CostExplorerAndBudgets />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/billing/support-plans',
    element: <SupportPlans />,
  },
];

export default Billing;
