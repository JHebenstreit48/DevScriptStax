import type { Subpage } from '@/types/navigation';

import Networking from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/networking';
import VolumesAndStorage from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/volumesAndStorage';
import Security from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/security';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/performance';
import Compose from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/compose';
import Debug from '@/navigation/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/debug';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Networking,
    VolumesAndStorage,
    Security,
    Performance,
    Compose,
    Debug,
  ],
};

export default Advanced;
