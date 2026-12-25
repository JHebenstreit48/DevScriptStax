import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Instances = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/coreServices/instances'));
const ObjectStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/coreServices/objectStorage'));
const ManagedDatabases = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/coreServices/managedDatabases'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/basics/core-services/instances',
    element: <Instances />,
  },
  {
    path: '/cloud-providers/vps/scaleway/basics/core-services/object-storage',
    element: <ObjectStorage />,
  },
  {
    path: '/cloud-providers/vps/scaleway/basics/core-services/managed-databases',
    element: <ManagedDatabases />,
  },
];

export default CoreServices;
