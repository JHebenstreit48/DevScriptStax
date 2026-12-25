import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DoctlCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/automation/doctlCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/advanced/automation/doctl-cli',
    element: <DoctlCLI />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
