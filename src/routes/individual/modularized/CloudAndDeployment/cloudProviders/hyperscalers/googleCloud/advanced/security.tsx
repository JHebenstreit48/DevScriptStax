import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SecurityCommandCenter = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/security/securityCommandCenter'));
const SecretManagerAndKMS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/security/secretManagerAndKMS'));

const Security: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/security/security-command-center',
    element: <SecurityCommandCenter />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/security/secret-manager-and-kms',
    element: <SecretManagerAndKMS />,
  },
];

export default Security;
