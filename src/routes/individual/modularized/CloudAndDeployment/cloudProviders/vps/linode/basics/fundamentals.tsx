import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/fundamentals/accountSetup'));
const CloudManagerOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/basics/fundamentals/cloudManagerOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/vps/linode/basics/fundamentals/cloud-manager-overview',
    element: <CloudManagerOverview />,
  },
];

export default Fundamentals;
