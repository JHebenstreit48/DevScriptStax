import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RemoteSSH = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/remote/remoteSSH'));
const DevContainers = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/remote/devContainers'));
const WSL = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/remote/wsl'));

const Remote: RouteObject[] = [
  {
    path: '/tools/vscode/advanced/remote/remote-ssh',
    element: <RemoteSSH />,
  },
  {
    path: '/tools/vscode/advanced/remote/dev-containers',
    element: <DevContainers />,
  },
  {
    path: '/tools/vscode/advanced/remote/wsl',
    element: <WSL />,
  },
];

export default Remote;
