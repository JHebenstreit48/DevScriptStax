import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/fundamentals/introduction'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/fundamentals/installSetup'));
const UITour = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/basics/fundamentals/uiTour'));

const Fundamentals: RouteObject[] = [
  {
    path: '/tools/vscode/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/tools/vscode/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/tools/vscode/basics/fundamentals/ui-tour',
    element: <UITour />,
  },
];

export default Fundamentals;
