import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIProviders = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/ciAndDeploy/ciProviders'));
const PerEnvironmentConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/ciAndDeploy/perEnvironmentConfig'));

const CiAndDeploy: RouteObject[] = [
  {
    path: '/environment/advanced/ci-and-deploy/ci-providers',
    element: <CIProviders />,
  },
  {
    path: '/environment/advanced/ci-and-deploy/per-environment-config',
    element: <PerEnvironmentConfig />,
  },
];

export default CiAndDeploy;
