import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ParametrizedTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/parametrization/parametrizedTests'));
const ParametrizeFixtures = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/parametrization/parametrizeFixtures'));

const Parametrization: RouteObject[] = [
  {
    path: '/pytest/advanced/parametrization/parametrized-tests',
    element: <ParametrizedTests />,
  },
  {
    path: '/pytest/advanced/parametrization/parametrize-fixtures',
    element: <ParametrizeFixtures />,
  },
];

export default Parametrization;
