import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CloudInit = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/deployment/cloudInit'));
const SnapshotsAndBackups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/deployment/snapshotsAndBackups'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/deployment/cloud-init',
    element: <CloudInit />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/deployment/snapshots-and-backups',
    element: <SnapshotsAndBackups />,
  },
];

export default Deployment;
