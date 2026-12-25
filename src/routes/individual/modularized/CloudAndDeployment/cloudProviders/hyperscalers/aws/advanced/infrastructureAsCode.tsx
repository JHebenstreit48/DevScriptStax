import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CloudFormation = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/infrastructureAsCode/cloudformation'));
const CDK = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/infrastructureAsCode/cdk'));

const InfrastructureAsCode: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/iac/cloudformation',
    element: <CloudFormation />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/iac/cdk',
    element: <CDK />,
  },
];

export default InfrastructureAsCode;
