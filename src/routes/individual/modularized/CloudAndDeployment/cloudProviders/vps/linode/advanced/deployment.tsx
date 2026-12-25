import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StackScripts = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/deployment/stackscripts'));
const MarketplaceApps = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/deployment/marketplaceApps'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/advanced/deployment/stackscripts',
    element: <StackScripts />,
  },
  {
    path: '/cloud-providers/vps/linode/advanced/deployment/marketplace-apps',
    element: <MarketplaceApps />,
  },
];

export default Deployment;
