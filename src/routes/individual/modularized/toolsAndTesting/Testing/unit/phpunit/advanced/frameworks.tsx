import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Laravel = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/frameworks/laravel'));
const Symfony = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/frameworks/symfony'));

const Frameworks: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/advanced/frameworks/laravel',
    element: <Laravel />,
  },
  {
    path: '/testing/unit/phpunit/advanced/frameworks/symfony',
    element: <Symfony />,
  },
];

export default Frameworks;
