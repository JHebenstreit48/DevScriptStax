import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CommandPalette = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/editing/commandPalette'));
const SearchReplace = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/editing/searchReplace'));
const MultiCursor = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/editing/multiCursor'));

const Editing: RouteObject[] = [
  {
    path: '/tools/vscode/basics/editing/command-palette',
    element: <CommandPalette />,
  },
  {
    path: '/tools/vscode/basics/editing/search-replace',
    element: <SearchReplace />,
  },
  {
    path: '/tools/vscode/basics/editing/multi-cursor',
    element: <MultiCursor />,
  },
];

export default Editing;
