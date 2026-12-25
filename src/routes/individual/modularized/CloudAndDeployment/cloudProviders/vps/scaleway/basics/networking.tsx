import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PrivateNetworksAndSecurityGroups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/networking/privateNetworksAndSecurityGroups'));
const LoadBalancers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/networking/loadBalancers'));

const Networking: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/basics/networking/private-networks-and-security-groups',
    element: <PrivateNetworksAndSecurityGroups />,
  },
  {
    path: '/cloud-providers/vps/scaleway/basics/networking/load-balancers',
    element: <LoadBalancers />,
  },
];

export default Networking;
