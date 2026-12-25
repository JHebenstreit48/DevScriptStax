import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/fundamentals/accountSetup'));
const ConsoleOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/fundamentals/consoleOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/fundamentals/console-overview',
    element: <ConsoleOverview />,
  },
];

export default Fundamentals;
