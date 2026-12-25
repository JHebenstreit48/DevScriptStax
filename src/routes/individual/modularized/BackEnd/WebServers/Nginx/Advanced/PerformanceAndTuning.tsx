import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OptimizationTechniques = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/PerformanceAndTuning/OptimizationTechniques'));
const KeepAliveAndTimeouts = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/PerformanceAndTuning/KeepAliveAndTimeouts'));

const PerformanceAndTuning: RouteObject[] = [
  {
    path: '/nginx/advanced/performance-tuning/optimization-techniques',
    element: <OptimizationTechniques />,
  },
  {
    path: '/nginx/advanced/performance-tuning/keep-alive-timeouts',
    element: <KeepAliveAndTimeouts />,
  },
];

export default PerformanceAndTuning;
