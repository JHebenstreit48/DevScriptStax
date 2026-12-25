import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ChaiAssertions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/assertionsSpies/chaiAssertions'));
const Sinon = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/assertionsSpies/sinon'));

const AssertionsSpies: RouteObject[] = [
  {
    path: '/testing/framework/mocha/basics/assertions-spies/chai-assertions',
    element: <ChaiAssertions />,
  },
  {
    path: '/testing/framework/mocha/basics/assertions-spies/sinon',
    element: <Sinon />,
  },
];

export default AssertionsSpies;
