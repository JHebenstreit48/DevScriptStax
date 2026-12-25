import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IBMCloudCLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/automation/ibmCloudCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/automation/ibm-cloud-cli',
    element: <IBMCloudCLI />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
