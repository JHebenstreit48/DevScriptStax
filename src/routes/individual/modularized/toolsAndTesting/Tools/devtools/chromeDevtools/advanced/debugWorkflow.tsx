import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BlackboxingAndIgnore = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/debugWorkflow/blackboxingAndIgnore'));
const BreakpointsAndWatch = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/debugWorkflow/breakpointsAndWatch'));

const DebugWorkflow: RouteObject[] = [
  {
    path: '/chrome-devtools/advanced/debug-workflow/blackboxing-and-ignore',
    element: <BlackboxingAndIgnore />,
  },
  {
    path: '/chrome-devtools/advanced/debug-workflow/breakpoints-and-watch',
    element: <BreakpointsAndWatch />,
  },
];

export default DebugWorkflow;
