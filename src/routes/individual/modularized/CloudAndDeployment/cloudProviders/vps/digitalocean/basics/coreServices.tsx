import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Droplets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/droplets'));
const Spaces = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/spaces'));
const ManagedDatabases = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/managedDatabases'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/basics/core-services/droplets',
    element: <Droplets />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/basics/core-services/spaces',
    element: <Spaces />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/basics/core-services/managed-databases',
    element: <ManagedDatabases />,
  },
];

export default CoreServices;
