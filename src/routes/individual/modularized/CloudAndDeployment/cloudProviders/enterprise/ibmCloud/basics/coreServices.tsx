import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VirtualServers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices/virtualServers'));
const CloudObjectStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices/cloudObjectStorage'));
const IBMDb2 = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices/ibmDb2'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/virtual-servers',
    element: <VirtualServers />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/cloud-object-storage',
    element: <CloudObjectStorage />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/basics/core-services/ibm-db2',
    element: <IBMDb2 />,
  },
];

export default CoreServices;
