import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Linodes = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/coreServices/linodes'));
const ObjectStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/coreServices/objectStorage'));
const ManagedDatabases = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/coreServices/managedDatabases'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/basics/core-services/linodes',
    element: <Linodes />,
  },
  {
    path: '/cloud-providers/vps/linode/basics/core-services/object-storage',
    element: <ObjectStorage />,
  },
  {
    path: '/cloud-providers/vps/linode/basics/core-services/managed-databases',
    element: <ManagedDatabases />,
  },
];

export default CoreServices;
