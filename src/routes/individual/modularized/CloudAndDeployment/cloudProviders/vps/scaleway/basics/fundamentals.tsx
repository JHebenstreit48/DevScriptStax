import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/fundamentals/accountSetup'));
const ConsoleOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/basics/fundamentals/consoleOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/vps/scaleway/basics/fundamentals/console-overview',
    element: <ConsoleOverview />,
  },
];

export default Fundamentals;
