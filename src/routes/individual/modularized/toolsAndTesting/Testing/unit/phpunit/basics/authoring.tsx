import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const AssertionsExpectations = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/authoring/assertionsExpectations'));
const DataProviders = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/authoring/dataProviders'));

const Authoring: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/basics/authoring/assertions-expectations',
    element: <AssertionsExpectations />,
  },
  {
    path: '/testing/unit/phpunit/basics/authoring/data-providers',
    element: <DataProviders />,
  },
];

export default Authoring;
