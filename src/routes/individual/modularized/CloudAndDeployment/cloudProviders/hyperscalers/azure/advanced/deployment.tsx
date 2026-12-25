import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DevOpsPipelines = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/deployment/devopsPipelines'));
const ContainerRegistry = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/deployment/containerRegistry'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/deployment/devops-pipelines',
    element: <DevOpsPipelines />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/deployment/container-registry',
    element: <ContainerRegistry />,
  },
];

export default Deployment;
