import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ElementsAndStyles = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/panels/elementsAndStyles'));
const ConsoleAndSources = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/panels/consoleAndSources'));

const Panels: RouteObject[] = [
  {
    path: '/chrome-devtools/basics/panels/elements-and-styles',
    element: <ElementsAndStyles />,
  },
  {
    path: '/chrome-devtools/basics/panels/console-and-sources',
    element: <ConsoleAndSources />,
  },
];

export default Panels;
