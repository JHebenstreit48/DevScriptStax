import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PerformanceTips = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/performance/performanceTips'));
const ExtensionProfiling = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/performance/extensionProfiling'));

const Performance: RouteObject[] = [
  {
    path: '/tools/vscode/advanced/perf/performance-tips',
    element: <PerformanceTips />,
  },
  {
    path: '/tools/vscode/advanced/perf/extension-profiling',
    element: <ExtensionProfiling />,
  },
];

export default Performance;
