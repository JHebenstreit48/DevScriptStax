import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ImagePerformance = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/performance/imagePerformance'));
const PreloadingLCP = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/performance/preloadingLCP'));
const OptimizationPipeline = lazy(() => import('@/pages/mainTabs/FrontEnd/HTML/images/advanced/performance/optimizationPipeline'));

const Performance: RouteObject[] = [
  {
    path: '/front-end/html/images/advanced/performance/image-performance',
    element: <ImagePerformance />,
  },
  {
    path: '/front-end/html/images/advanced/performance/preloading-lcp',
    element: <PreloadingLCP />,
  },
  {
    path: '/front-end/html/images/advanced/performance/optimization-pipeline',
    element: <OptimizationPipeline />,
  },
];

export default Performance;
