import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DefenderForCloud = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/security/defenderForCloud'));
const KeyVault = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/security/keyVault'));

const Security: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/security/defender-for-cloud',
    element: <DefenderForCloud />,
  },
  {
    path: '/cloud-providers/hyperscalers/azure/advanced/security/key-vault',
    element: <KeyVault />,
  },
];

export default Security;
