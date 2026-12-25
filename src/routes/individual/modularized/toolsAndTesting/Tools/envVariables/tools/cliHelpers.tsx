import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CrossEnv = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/cliHelpers/crossEnv'));
const EnvCmdAndDirenv = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/cliHelpers/envCmdAndDirenv'));

const CliHelpers: RouteObject[] = [
  {
    path: '/environment/tools/cli-helpers/cross-env',
    element: <CrossEnv />,
  },
  {
    path: '/environment/tools/cli-helpers/env-cmd-and-direnv',
    element: <EnvCmdAndDirenv />,
  },
];

export default CliHelpers;
