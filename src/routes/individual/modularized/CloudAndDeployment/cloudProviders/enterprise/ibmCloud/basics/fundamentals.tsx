import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/fundamentals/accountSetup'));
const DashboardOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/fundamentals/dashboardOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/fundamentals/dashboard-overview',
    element: <DashboardOverview />,
  },
];

export default Fundamentals;
