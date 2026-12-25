import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/fundamentals/introduction'));
const FileConventions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/fundamentals/fileConventions'));
const NamingAndPrefixes = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/fundamentals/namingAndPrefixes'));

const Fundamentals: RouteObject[] = [
  {
    path: '/environment/basics/fundamentals/what-are-env-vars',
    element: <Introduction />,
  },
  {
    path: '/environment/basics/fundamentals/file-conventions',
    element: <FileConventions />,
  },
  {
    path: '/environment/basics/fundamentals/naming-and-prefixes',
    element: <NamingAndPrefixes />,
  },
];

export default Fundamentals;
