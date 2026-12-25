import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OSAndShell = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/loading/osAndShell'));
const DotenvFiles = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/loading/dotenvFiles'));

const Loading: RouteObject[] = [
  {
    path: '/environment/basics/loading/os-and-shell',
    element: <OSAndShell />,
  },
  {
    path: '/environment/basics/loading/dotenv-files',
    element: <DotenvFiles />,
  },
];

export default Loading;
