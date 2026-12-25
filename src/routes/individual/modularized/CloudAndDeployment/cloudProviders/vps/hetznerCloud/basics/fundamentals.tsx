import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/fundamentals/accountSetup'));
const CloudConsoleOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/fundamentals/cloudConsoleOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/basics/fundamentals/cloud-console-overview',
    element: <CloudConsoleOverview />,
  },
];

export default Fundamentals;
