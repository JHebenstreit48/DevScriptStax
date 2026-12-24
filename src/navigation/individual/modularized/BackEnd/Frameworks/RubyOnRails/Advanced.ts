import type { Subpage } from '@/types/navigation';

import API from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Advanced/api';
import BackgroundRealtime from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Advanced/backgroundRealtime';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Advanced/security';
import PerformanceCaching from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Advanced/performanceCaching';
import Observability from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Advanced/observability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    API,
    BackgroundRealtime,
    Security,
    PerformanceCaching,
    Observability,
  ],
};

export default Advanced;
