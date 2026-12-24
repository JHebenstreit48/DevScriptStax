import type { Subpage } from '@/types/navigation';

import Integrations from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/integrations';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/performance';
import PluginsExt from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/pluginsExt';
import Monorepos from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/monorepos';
import SecurityPolicy from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/securityPolicy';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Integrations,
    Performance,
    PluginsExt,
    Monorepos,
    SecurityPolicy,
  ],
};

export default Advanced;
