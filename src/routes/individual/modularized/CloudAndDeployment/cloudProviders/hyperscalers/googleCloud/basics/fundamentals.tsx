import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/fundamentals/accountSetup'));
const ConsoleAndCloudShell = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/fundamentals/consoleAndCloudShell'));
const GcloudCLISetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/fundamentals/gcloudCLISetup'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/console-and-cloud-shell',
    element: <ConsoleAndCloudShell />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/gcloud-cli-setup',
    element: <GcloudCLISetup />,
  },
];

export default Fundamentals;
