import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Transpile = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/core/transpile'));
const Polyfills = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/core/polyfills'));

const Core: RouteObject[] = [
  {
    path: '/tools/bundling/babel/basics/core/transpile',
    element: <Transpile />,
  },
  {
    path: '/tools/bundling/babel/basics/core/polyfills',
    element: <Polyfills />,
  },
];

export default Core;
