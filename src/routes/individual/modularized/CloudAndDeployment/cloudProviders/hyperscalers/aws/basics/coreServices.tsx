import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const EC2 = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/ec2'));
const S3 = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/s3'));
const RDS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/rds'));
const VPCAndNetworking = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices/vpcAndNetworking'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/basics/core-services/ec2',
    element: <EC2 />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/core-services/s3',
    element: <S3 />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/core-services/rds',
    element: <RDS />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/core-services/vpc-and-networking',
    element: <VPCAndNetworking />,
  },
];

export default CoreServices;
