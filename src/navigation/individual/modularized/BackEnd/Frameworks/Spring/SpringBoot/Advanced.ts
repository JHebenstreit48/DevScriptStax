import type { Subpage } from '@/types/navigation';

import APISpring from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/apiSpring';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/security';
import DataAdvanced from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/dataAdvanced';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/observability';
import Production from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/production';
import AsyncScheduling from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced/asyncScheduling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    APISpring,
    Security,
    DataAdvanced,
    Observability,
    Production,
    AsyncScheduling,
  ],
};

export default Advanced;
