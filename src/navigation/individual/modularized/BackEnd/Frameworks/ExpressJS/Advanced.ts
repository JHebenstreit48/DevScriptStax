import type { Subpage } from '@/types/navigation';

import APIPatterns from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/apiPatterns';
import Auth from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/auth';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/security';
import Performance from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/performance';
import Production from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/production';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/ExpressJS/Advanced/observability';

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
