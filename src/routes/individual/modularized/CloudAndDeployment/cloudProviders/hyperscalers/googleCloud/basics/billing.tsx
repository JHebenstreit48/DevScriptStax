import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountsAndBudgets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/billing/accountsAndBudgets'));
const CostManagementTools = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/billing/costManagementTools'));

const Billing: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/billing/accounts-and-budgets',
    element: <AccountsAndBudgets />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/billing/cost-management-tools',
    element: <CostManagementTools />,
  },
];

export default Billing;
