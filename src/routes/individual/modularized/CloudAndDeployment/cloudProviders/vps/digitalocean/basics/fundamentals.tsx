import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AccountSetup = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/fundamentals/accountSetup'));
const ControlPanelOverview = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/fundamentals/controlPanelOverview'));

const Fundamentals: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/basics/fundamentals/account-setup',
    element: <AccountSetup />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/basics/fundamentals/control-panel-overview',
    element: <ControlPanelOverview />,
  },
];

export default Fundamentals;
