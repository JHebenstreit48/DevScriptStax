import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SourceMapsAndDiagnostics = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/advanced/performanceAndDebug/SourceMapsAndDiagnostics'));
const CachingAndParallel = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Postprocessors/foundations/advanced/performanceAndDebug/CachingAndParallel'));

const PerformanceAndDebug: RouteObject[] = [
  {
    path: '/css/tools/postprocessors/advanced/performance-and-debug/source-maps-and-diagnostics',
    element: <SourceMapsAndDiagnostics />,
  },
  {
    path: '/css/tools/postprocessors/advanced/performance-and-debug/caching-and-parallel',
    element: <CachingAndParallel />,
  },
];

export default PerformanceAndDebug;
