import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SecretsStorage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/securityAndSecrets/secretsStorage'));
const RotationAndExposure = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/securityAndSecrets/rotationAndExposure'));

const SecurityAndSecrets: RouteObject[] = [
  {
    path: '/environment/advanced/security-and-secrets/secrets-storage',
    element: <SecretsStorage />,
  },
  {
    path: '/environment/advanced/security-and-secrets/rotation-and-exposure',
    element: <RotationAndExposure />,
  },
];

export default SecurityAndSecrets;
