import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const React = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/frameworkIntegrations/react'));
const VueSvelte = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/frameworkIntegrations/vueSvelte'));

const FrameworkIntegrations: RouteObject[] = [
  {
    path: '/testing/framework/vitest/advanced/frameworks/react',
    element: <React />,
  },
  {
    path: '/testing/framework/vitest/advanced/frameworks/vue-svelte',
    element: <VueSvelte />,
  },
];

export default FrameworkIntegrations;
