import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/fundamentals/accountSetup'));
const PortalOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/fundamentals/portalOverview'));
const CLISetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/fundamentals/cliSetup'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/portal-overview',
    element: <PortalOverview />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/cli-setup',
    element: <CLISetup />,
  },
];

export default Fundamentals;
