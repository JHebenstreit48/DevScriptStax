import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CachingOverview = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/CachingAndCompression/CachingOverview'));
const FastCGICache = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/CachingAndCompression/FastCGICache'));
const GzipAndBrotli = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/CachingAndCompression/GzipAndBrotli'));
const CachePerformance = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Advanced/CachingAndCompression/CachePerformance'));

const CachingAndCompression: RouteObject[] = [
  {
    path: '/nginx/advanced/caching-compression/caching-overview',
    element: <CachingOverview />,
  },
  {
    path: '/nginx/advanced/caching-compression/fastcgi-cache',
    element: <FastCGICache />,
  },
  {
    path: '/nginx/advanced/caching-compression/gzip-brotli',
    element: <GzipAndBrotli />,
  },
  {
    path: '/nginx/advanced/caching-compression/cache-performance',
    element: <CachePerformance />,
  },
];

export default CachingAndCompression;
