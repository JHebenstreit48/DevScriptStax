import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HighAvailability = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture/highAvailability'));
const FunctionsAndServerless = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture/functionsAndServerless'));
const AKS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture/aks'));

const Architecture: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/architecture/high-availability',
    element: <HighAvailability />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/architecture/functions-and-serverless',
    element: <FunctionsAndServerless />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/architecture/aks',
    element: <AKS />,
  },
];

export default Architecture;
