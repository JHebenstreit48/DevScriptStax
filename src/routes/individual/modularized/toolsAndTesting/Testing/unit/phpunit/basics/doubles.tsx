import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MocksStubs = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/doubles/mocksStubs'));
const Prophecy = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/doubles/prophecy'));

const Doubles: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/basics/doubles/mocks-stubs',
    element: <MocksStubs />,
  },
  {
    path: '/testing/unit/phpunit/basics/doubles/prophecy',
    element: <Prophecy />,
  },
];

export default Doubles;
