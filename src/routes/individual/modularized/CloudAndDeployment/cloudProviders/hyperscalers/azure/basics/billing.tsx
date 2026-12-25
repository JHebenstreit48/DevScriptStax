import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CostManagementAndBudgets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/billing/costManagementAndBudgets'));
const PricingCalculator = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/billing/pricingCalculator'));

const Billing: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/basics/billing/cost-management-and-budgets',
    element: <CostManagementAndBudgets />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/billing/pricing-calculator',
    element: <PricingCalculator />,
  },
];

export default Billing;
