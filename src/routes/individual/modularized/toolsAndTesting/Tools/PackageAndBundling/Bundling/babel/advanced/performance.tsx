import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CacheTargets = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/performance/cacheTargets'));
const PluginTuning = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/performance/pluginTuning'));

const Performance: RouteObject[] = [
  {
    path: '/tools/bundling/babel/advanced/perf/cache-targets',
    element: <CacheTargets />,
  },
  {
    path: '/tools/bundling/babel/advanced/perf/plugin-tuning',
    element: <PluginTuning />,
  },
];

export default Performance;
