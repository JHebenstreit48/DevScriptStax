import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Installing = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/extensions/installing'));
const Recommended = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/extensions/recommended'));

const Extensions: RouteObject[] = [
  {
    path: '/tools/vscode/basics/extensions/installing',
    element: <Installing />,
  },
  {
    path: '/tools/vscode/basics/extensions/recommended',
    element: <Recommended />,
  },
];

export default Extensions;
