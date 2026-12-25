import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RecordAndAnalyze = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/performance/recordAndAnalyze'));
const FramesAndJank = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/performance/framesAndJank'));

const Performance: RouteObject[] = [
  {
    path: '/chrome-devtools/advanced/performance/record-and-analyze',
    element: <RecordAndAnalyze />,
  },
  {
    path: '/chrome-devtools/advanced/performance/frames-and-jank',
    element: <FramesAndJank />,
  },
];

export default Performance;
