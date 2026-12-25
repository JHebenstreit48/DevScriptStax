import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Servers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices/servers'));
const Volumes = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices/volumes'));
const ObjectStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices/objectStorage'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/servers',
    element: <Servers />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/volumes',
    element: <Volumes />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/core-services/object-storage',
    element: <ObjectStorage />,
  },
];

export default CoreServices;
