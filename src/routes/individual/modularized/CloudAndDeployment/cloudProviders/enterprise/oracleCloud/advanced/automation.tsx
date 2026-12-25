import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OCICLI = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/automation/ociCLI'));
const Terraform = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/automation/terraform'));

const Automation: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/automation/oci-cli',
    element: <OCICLI />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/automation/terraform',
    element: <Terraform />,
  },
];

export default Automation;
