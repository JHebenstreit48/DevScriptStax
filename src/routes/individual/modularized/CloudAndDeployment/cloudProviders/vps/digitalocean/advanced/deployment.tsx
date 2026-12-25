import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AppPlatform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/deployment/appPlatform'));
const FunctionsServerless = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/deployment/functionsServerless'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/advanced/deployment/app-platform',
    element: <AppPlatform />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/advanced/deployment/functions-serverless',
    element: <FunctionsServerless />,
  },
];

export default Deployment;
