import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ScalewayCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/automation/scalewayCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/advanced/automation/scaleway-cli',
    element: <ScalewayCLI />,
  },
  {
    path: '/cloud-providers/vps/scaleway/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
