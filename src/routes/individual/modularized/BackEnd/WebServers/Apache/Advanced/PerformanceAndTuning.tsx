import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MPMsAndConcurrency = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/PerformanceAndTuning/MPMsAndConcurrency'));
const CachingAndCompression = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/PerformanceAndTuning/CachingAndCompression'));
const KeepAliveAndTimeouts = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/PerformanceAndTuning/KeepAliveAndTimeouts'));
const OptimizationTechniques = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/PerformanceAndTuning/OptimizationTechniques'));

const PerformanceAndTuning: RouteObject[] = [
  {
    path: '/apache/advanced/performance-tuning/mpms-concurrency',
    element: <MPMsAndConcurrency />,
  },
  {
    path: '/apache/advanced/performance-tuning/caching-compression',
    element: <CachingAndCompression />,
  },
  {
    path: '/apache/advanced/performance-tuning/keep-alive-timeouts',
    element: <KeepAliveAndTimeouts />,
  },
  {
    path: '/apache/advanced/performance-tuning/optimization-techniques',
    element: <OptimizationTechniques />,
  },
];

export default PerformanceAndTuning;
