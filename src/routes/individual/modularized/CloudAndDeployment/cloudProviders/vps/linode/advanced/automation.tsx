import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LinodeCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/automation/linodeCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/advanced/automation/linode-cli',
    element: <LinodeCLI />,
  },
  {
    path: '/cloud-providers/vps/linode/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
