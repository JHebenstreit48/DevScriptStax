import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/fundamentals/accountSetup'));
const ConsoleOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/fundamentals/consoleOverview'));
const CLISetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/fundamentals/cliSetup'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/console-overview',
    element: <ConsoleOverview />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/cli-setup',
    element: <CLISetup />,
  },
];

export default Fundamentals;
