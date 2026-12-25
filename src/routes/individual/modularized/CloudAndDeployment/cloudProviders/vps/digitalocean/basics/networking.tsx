import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VPCAndFirewalls = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/networking/vpcAndFirewalls'));
const LoadBalancers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/networking/loadBalancers'));

const Networking: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/basics/networking/vpc-and-firewalls',
    element: <VPCAndFirewalls />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/basics/networking/load-balancers',
    element: <LoadBalancers />,
  },
];

export default Networking;
