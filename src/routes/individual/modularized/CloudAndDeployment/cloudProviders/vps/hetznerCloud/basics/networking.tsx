import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PrivateNetworksAndFirewalls = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/networking/privateNetworksAndFirewalls'));
const LoadBalancers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/networking/loadBalancers'));

const Networking: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/networking/private-networks-and-firewalls',
    element: <PrivateNetworksAndFirewalls />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/networking/load-balancers',
    element: <LoadBalancers />,
  },
];

export default Networking;
