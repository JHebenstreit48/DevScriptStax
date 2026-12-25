import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const VirtualMachines = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/virtualMachines'));
const BlobStorage = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/blobStorage'));
const AzureSQL = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/azureSQL'));
const VirtualNetworks = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/virtualNetworks'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/basics/core-services/virtual-machines',
    element: <VirtualMachines />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/core-services/blob-storage',
    element: <BlobStorage />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/core-services/azure-sql',
    element: <AzureSQL />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/core-services/virtual-networks',
    element: <VirtualNetworks />,
  },
];

export default CoreServices;
