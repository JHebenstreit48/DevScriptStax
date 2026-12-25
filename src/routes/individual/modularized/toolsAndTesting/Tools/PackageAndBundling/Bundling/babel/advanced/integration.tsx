import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Webpack = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/integration/webpack'));
const Jest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/integration/jest'));

const Integration: RouteObject[] = [
  {
    path: '/tools/bundling/babel/advanced/integration/webpack',
    element: <Webpack />,
  },
  {
    path: '/tools/bundling/babel/advanced/integration/jest',
    element: <Jest />,
  },
];

export default Integration;
