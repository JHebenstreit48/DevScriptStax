import type { Subpage } from '@/types/navigation';

import APIPatterns from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/apiPatterns';
import Auth from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/auth';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/security';
import Performance from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/performance';
import Production from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/production';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Advanced/observability';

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
