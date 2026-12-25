import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Terminal = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/builtIn/terminal'));
const SourceControl = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/builtIn/sourceControl'));
const Problems = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/builtIn/problems'));

const BuiltIn: RouteObject[] = [
  {
    path: '/tools/vscode/basics/built-in/terminal',
    element: <Terminal />,
  },
  {
    path: '/tools/vscode/basics/built-in/source-control',
    element: <SourceControl />,
  },
  {
    path: '/tools/vscode/basics/built-in/problems',
    element: <Problems />,
  },
];

export default BuiltIn;
