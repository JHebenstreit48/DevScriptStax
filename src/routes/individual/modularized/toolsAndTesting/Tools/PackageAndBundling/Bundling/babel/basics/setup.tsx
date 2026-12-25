import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const InstallCLI = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/setup/installCLI'));
const Config = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/setup/config'));

const Setup: RouteObject[] = [
  {
    path: '/tools/bundling/babel/basics/setup/install-cli',
    element: <InstallCLI />,
  },
  {
    path: '/tools/bundling/babel/basics/setup/config',
    element: <Config />,
  },
];

export default Setup;
