import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const React = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/frameworkIntegrations/react'));
const NextJsIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/frameworkIntegrations/nextJsIntegration'));

const FrameworkIntegrations: RouteObject[] = [
  {
    path: '/testing/framework/mocha/advanced/frameworks/react',
    element: <React />,
  },
  {
    path: '/testing/framework/mocha/advanced/frameworks/nextjs',
    element: <NextJsIntegration />,
  },
];

export default FrameworkIntegrations;
