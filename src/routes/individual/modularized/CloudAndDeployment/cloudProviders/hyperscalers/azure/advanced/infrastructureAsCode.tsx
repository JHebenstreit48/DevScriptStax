import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ARMAndBicep = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/infrastructureAsCode/armAndBicep'));
const TerraformOnAzure = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/infrastructureAsCode/terraformOnAzure'));

const InfrastructureAsCode: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/iac/arm-and-bicep',
    element: <ARMAndBicep />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/iac/terraform-on-azure',
    element: <TerraformOnAzure />,
  },
];

export default InfrastructureAsCode;
