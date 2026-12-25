import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WhatIsBabel = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/fundamentals/whatIsBabel'));
const PresetsPlugins = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/fundamentals/presetsPlugins'));

const Fundamentals: RouteObject[] = [
  {
    path: '/tools/bundling/babel/basics/fundamentals/intro',
    element: <WhatIsBabel />,
  },
  {
    path: '/tools/bundling/babel/basics/fundamentals/presets-plugins',
    element: <PresetsPlugins />,
  },
];

export default Fundamentals;
