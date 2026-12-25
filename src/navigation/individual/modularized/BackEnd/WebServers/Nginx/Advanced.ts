import type { Subpage } from '@/types/navigation';

import ProxyLoadBalancing from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Advanced/proxyLoadBalancing';
import CachingCompression from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Advanced/cachingCompression';
import SecurityHardening from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Advanced/securityHardening';
import PerformanceTuning from '@/navigation/individual/modularized/BackEnd/WebServers/Nginx/Advanced/performanceTuning';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ProxyLoadBalancing,
    CachingCompression,
    SecurityHardening,
    PerformanceTuning,
  ],
};

export default Advanced;
