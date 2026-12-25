import type { Subpage } from '@/types/navigation';

import ConcurrencyProcesses from '@/navigation/individual/modularized/BackEnd/Frameworks/NodeJs/Advanced/concurrencyProcesses';
import Performance from '@/navigation/individual/modularized/BackEnd/Frameworks/NodeJs/Advanced/performance';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/NodeJs/Advanced/observability';
import Production from '@/navigation/individual/modularized/BackEnd/Frameworks/NodeJs/Advanced/production';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/NodeJs/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ConcurrencyProcesses,
    Performance,
    Observability,
    Production,
    Security,
  ],
};

export default Advanced;
