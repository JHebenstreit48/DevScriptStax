import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CloudGuard = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/security/cloudGuard'));
const VaultAndKeyManagement = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/security/vaultAndKeyManagement'));

const Security: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/security/cloud-guard',
    element: <CloudGuard />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/security/vault-and-key-management',
    element: <VaultAndKeyManagement />,
  },
];

export default Security;
