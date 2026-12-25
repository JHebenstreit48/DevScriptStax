import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MockingAndPatching = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/isolationAndMocking/mockingAndPatching'));
const ExceptionsAndErrorCases = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/isolationAndMocking/exceptionsAndErrorCases'));

const IsolationAndMocking: RouteObject[] = [
  {
    path: '/pytest/advanced/isolation-and-mocking/mocking-and-patching',
    element: <MockingAndPatching />,
  },
  {
    path: '/pytest/advanced/isolation-and-mocking/exceptions-and-error-cases',
    element: <ExceptionsAndErrorCases />,
  },
];

export default IsolationAndMocking;
