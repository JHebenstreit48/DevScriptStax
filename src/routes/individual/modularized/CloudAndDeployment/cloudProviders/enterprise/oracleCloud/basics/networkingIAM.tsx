import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VCNAndSubnets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/networkingIAM/vcnAndSubnets'));
const IAMPoliciesAndCompartments = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/networkingIAM/iamPoliciesAndCompartments'));

const NetworkingIAM: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/networking-iam/vcn-and-subnets',
    element: <VCNAndSubnets />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/networking-iam/iam-policies-and-compartments',
    element: <IAMPoliciesAndCompartments />,
  },
];

export default NetworkingIAM;
