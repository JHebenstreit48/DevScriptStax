import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VPCAndSecurityGroups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/networkingIAM/vpcAndSecurityGroups'));
const RAMIAM = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/networkingIAM/ramIAM'));

const NetworkingIAM: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/networking-iam/vpc-and-security-groups',
    element: <VPCAndSecurityGroups />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/networking-iam/ram-iam',
    element: <RAMIAM />,
  },
];

export default NetworkingIAM;
