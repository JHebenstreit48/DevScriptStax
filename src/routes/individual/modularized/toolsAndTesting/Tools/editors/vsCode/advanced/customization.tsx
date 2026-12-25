import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Keybindings = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/customization/keybindings'));
const SettingsJson = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/customization/settingsJson'));
const Snippets = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/customization/snippets'));

const Customization: RouteObject[] = [
  {
    path: '/tools/vscode/advanced/customization/keybindings',
    element: <Keybindings />,
  },
  {
    path: '/tools/vscode/advanced/customization/settings-json',
    element: <SettingsJson />,
  },
  {
    path: '/tools/vscode/advanced/customization/snippets',
    element: <Snippets />,
  },
];

export default Customization;
