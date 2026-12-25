import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DotenvExample = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/workflow/dotenvExample'));
const LocalOverrides = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/workflow/localOverrides'));

const Workflow: RouteObject[] = [
  {
    path: '/environment/tools/workflow/dotenv-example',
    element: <DotenvExample />,
  },
  {
    path: '/environment/tools/workflow/local-overrides',
    element: <LocalOverrides />,
  },
];

export default Workflow;
