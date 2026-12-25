import type { Subpage } from '@/types/navigation';

import SharedBehaviour from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Advanced/sharedBehaviour';
import Configuration from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Advanced/configuration';
import Frameworks from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Advanced/frameworks';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SharedBehaviour,
    Configuration,
    Frameworks,
    Performance,
  ],
};

export default Advanced;
