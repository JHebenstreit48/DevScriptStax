import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ComputeEngine = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/computeEngine'));
const CloudStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/cloudStorage'));
const CloudSQL = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/cloudSQL'));
const VPCAndNetworking = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/vpcAndNetworking'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/compute-engine',
    element: <ComputeEngine />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/cloud-storage',
    element: <CloudStorage />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/cloud-sql',
    element: <CloudSQL />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/core-services/vpc-and-networking',
    element: <VPCAndNetworking />,
  },
];

export default CoreServices;
