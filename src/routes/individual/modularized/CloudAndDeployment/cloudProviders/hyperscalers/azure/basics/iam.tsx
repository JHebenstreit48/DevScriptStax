import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AzureADAndRBAC = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/iam/azureADAndRBAC'));
const ManagedIdentities = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/iam/managedIdentities'));

const Iam: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/basics/iam/azure-ad-and-rbac',
    element: <AzureADAndRBAC />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/basics/iam/managed-identities',
    element: <ManagedIdentities />,
  },
];

export default Iam;
