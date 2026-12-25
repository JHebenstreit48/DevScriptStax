import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SecurityHubAndGuardDuty = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/security/securityHubAndGuardDuty'));
const KMSAndSecretsManager = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/security/kmsAndSecretsManager'));

const Security: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/security/security-hub-and-guardduty',
    element: <SecurityHubAndGuardDuty />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/security/kms-and-secrets-manager',
    element: <KMSAndSecretsManager />,
  },
];

export default Security;
