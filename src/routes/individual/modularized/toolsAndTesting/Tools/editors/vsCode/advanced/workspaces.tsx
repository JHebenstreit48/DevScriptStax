import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MultiRoot = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/multiRoot'));
const Profiles = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/profiles'));
const SettingsSync = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/workspaces/settingsSync'));

const Workspaces: RouteObject[] = [
  {
    path: '/tools/vscode/advanced/workspaces/multi-root',
    element: <MultiRoot />,
  },
  {
    path: '/tools/vscode/advanced/workspaces/profiles',
    element: <Profiles />,
  },
  {
    path: '/tools/vscode/advanced/workspaces/settings-sync',
    element: <SettingsSync />,
  },
];

export default Workspaces;
