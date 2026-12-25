import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReservedInstancesAndSavingsPlans = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/cost/reservedInstancesAndSavingsPlans'));
const SpotInstances = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/cost/spotInstances'));

const Cost: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/cost/reserved-instances-and-savings-plans',
    element: <ReservedInstancesAndSavingsPlans />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/cost/spot-instances',
    element: <SpotInstances />,
  },
];

export default Cost;
