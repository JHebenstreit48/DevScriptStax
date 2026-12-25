import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DeploymentManager = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/infrastructureAsCode/deploymentManager'));
const TerraformOnGCP = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/infrastructureAsCode/terraformOnGCP'));

const InfrastructureAsCode: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/iac/deployment-manager',
    element: <DeploymentManager />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/iac/terraform-on-gcp',
    element: <TerraformOnGCP />,
  },
];

export default InfrastructureAsCode;
