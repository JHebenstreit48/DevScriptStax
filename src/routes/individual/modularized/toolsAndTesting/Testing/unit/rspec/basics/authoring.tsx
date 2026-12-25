import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DescribeContext = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/authoring/describeContext'));
const LetSubject = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/authoring/letSubject'));
const BeforeAfterHooks = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/authoring/beforeAfterHooks'));

const Authoring: RouteObject[] = [
  {
    path: '/testing/unit/rspec/basics/authoring/describe-context',
    element: <DescribeContext />,
  },
  {
    path: '/testing/unit/rspec/basics/authoring/let-subject',
    element: <LetSubject />,
  },
  {
    path: '/testing/unit/rspec/basics/authoring/before-after-hooks',
    element: <BeforeAfterHooks />,
  },
];

export default Authoring;
