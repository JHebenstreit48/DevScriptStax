import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HcloudCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/automation/hcloudCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/automation/hcloud-cli',
    element: <HcloudCLI />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
