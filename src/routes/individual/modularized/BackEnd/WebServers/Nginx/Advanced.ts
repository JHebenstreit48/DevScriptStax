import { RouteObject } from 'react-router-dom';

import ProxyAndLoadBalancing from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Advanced/ProxyAndLoadBalancing';
import CachingAndCompression from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Advanced/CachingAndCompression';
import SecurityAndHardening from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Advanced/SecurityAndHardening';
import PerformanceAndTuning from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Advanced/PerformanceAndTuning';

const Advanced: RouteObject[] = [
  ...ProxyAndLoadBalancing,
  ...CachingAndCompression,
  ...SecurityAndHardening,
  ...PerformanceAndTuning,
];

export default Advanced;
