import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ComputeInstances = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/coreServices/computeInstances'));
const ObjectStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/coreServices/objectStorage'));
const AutonomousDatabase = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/coreServices/autonomousDatabase'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/compute-instances',
    element: <ComputeInstances />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/object-storage',
    element: <ObjectStorage />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/basics/core-services/autonomous-database',
    element: <AutonomousDatabase />,
  },
];

export default CoreServices;
