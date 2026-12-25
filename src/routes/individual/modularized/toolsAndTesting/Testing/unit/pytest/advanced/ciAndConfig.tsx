import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PyprojectAndPytestIni = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/ciAndConfig/pyprojectAndPytestIni'));
const CIIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/ciAndConfig/ciIntegration'));

const CiAndConfig: RouteObject[] = [
  {
    path: '/pytest/advanced/ci-and-config/pyproject-and-pytest-ini',
    element: <PyprojectAndPytestIni />,
  },
  {
    path: '/pytest/advanced/ci-and-config/ci-integration',
    element: <CIIntegration />,
  },
];

export default CiAndConfig;
