import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReactTestingLibrary = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/frameworks/reactTestingLibrary'));
const NextjsConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/frameworks/nextjsConfig'));

const Frameworks: RouteObject[] = [
  {
    path: '/testing/framework/jest/advanced/frameworks/react-testing-library',
    element: <ReactTestingLibrary />,
  },
  {
    path: '/testing/framework/jest/advanced/frameworks/nextjs-config',
    element: <NextjsConfig />,
  },
];

export default Frameworks;
