import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/fundamentals/accountSetup'));
const ConsoleOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/fundamentals/consoleOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/fundamentals/console-overview',
    element: <ConsoleOverview />,
  },
];

export default Fundamentals;
