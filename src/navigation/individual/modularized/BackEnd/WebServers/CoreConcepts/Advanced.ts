import type { Subpage } from '@/types/navigation';

import Scalability from '@/navigation/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/scalability';
import PerformanceHardening from '@/navigation/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/performanceHardening';
import Observability from '@/navigation/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/observability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Scalability,
    PerformanceHardening,
    Observability,
  ],
};

export default Advanced;
