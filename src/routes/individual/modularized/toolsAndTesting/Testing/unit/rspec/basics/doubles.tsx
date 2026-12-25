import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MocksStubs = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/doubles/mocksStubs'));
const MessageExpectations = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/doubles/messageExpectations'));

const Doubles: RouteObject[] = [
  {
    path: '/testing/unit/rspec/basics/doubles/mocks-stubs',
    element: <MocksStubs />,
  },
  {
    path: '/testing/unit/rspec/basics/doubles/message-expectations',
    element: <MessageExpectations />,
  },
];

export default Doubles;
