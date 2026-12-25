import type { Subpage } from '@/types/navigation';

import APIPatterns from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/apiPatterns';
import Auth from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/auth';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/security';
import Performance from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/performance';
import Production from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/production';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Advanced/observability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    APIPatterns,
    Auth,
    Security,
    Performance,
    Production,
    Observability,
  ],
};

export default Advanced;
