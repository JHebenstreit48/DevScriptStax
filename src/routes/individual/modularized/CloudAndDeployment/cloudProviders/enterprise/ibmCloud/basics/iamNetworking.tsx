import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IAMUsersAndAccessGroups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/iamNetworking/iamUsersAndAccessGroups'));
const VPCAndSecurityGroups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/iamNetworking/vpcAndSecurityGroups'));

const IamNetworking: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/iam-networking/iam-users-and-access-groups',
    element: <IAMUsersAndAccessGroups />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/iam-networking/vpc-and-security-groups',
    element: <VPCAndSecurityGroups />,
  },
];

export default IamNetworking;
