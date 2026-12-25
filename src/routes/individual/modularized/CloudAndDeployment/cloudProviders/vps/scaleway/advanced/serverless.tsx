import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ServerlessFunctions = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/serverless/serverlessFunctions'));
const ServerlessContainers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/serverless/serverlessContainers'));

const Serverless: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/advanced/serverless/serverless-functions',
    element: <ServerlessFunctions />,
  },
  {
    path: '/cloud-providers/vps/scaleway/advanced/serverless/serverless-containers',
    element: <ServerlessContainers />,
  },
];

export default Serverless;
