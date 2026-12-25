import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VLANsAndFirewalls = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/networking/vlansAndFirewalls'));
const NodeBalancers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/networking/nodebalancers'));

const Networking: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/basics/networking/vlans-and-firewalls',
    element: <VLANsAndFirewalls />,
  },
  {
    path: '/cloud-providers/vps/linode/basics/networking/nodebalancers',
    element: <NodeBalancers />,
  },
];

export default Networking;
