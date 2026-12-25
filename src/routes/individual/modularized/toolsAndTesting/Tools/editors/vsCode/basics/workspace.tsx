import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FilesFolders = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/workspace/filesFolders'));
const WorkspaceVsUser = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/workspace/workspaceVsUser'));
const SettingsBasics = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/workspace/settingsBasics'));

const Workspace: RouteObject[] = [
  {
    path: '/tools/vscode/basics/workspace/files-folders',
    element: <FilesFolders />,
  },
  {
    path: '/tools/vscode/basics/workspace/workspace-vs-user',
    element: <WorkspaceVsUser />,
  },
  {
    path: '/tools/vscode/basics/workspace/settings-basics',
    element: <SettingsBasics />,
  },
];

export default Workspace;
