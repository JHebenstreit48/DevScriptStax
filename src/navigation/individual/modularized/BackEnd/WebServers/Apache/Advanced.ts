import type { Subpage } from '@/types/navigation';

import Modules from '@/navigation/individual/modularized/BackEnd/WebServers/Apache/Advanced/modules';
import SecurityHardening from '@/navigation/individual/modularized/BackEnd/WebServers/Apache/Advanced/securityHardening';
import PerformanceTuning from '@/navigation/individual/modularized/BackEnd/WebServers/Apache/Advanced/performanceTuning';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Modules,
    SecurityHardening,
    PerformanceTuning,
  ],
};

export default Advanced;
