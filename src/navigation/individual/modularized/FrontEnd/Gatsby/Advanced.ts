import type { Subpage } from '@/types/navigation';

import Rendering from '@/navigation/individual/modularized/FrontEnd/Gatsby/Advanced/rendering';
import Performance from '@/navigation/individual/modularized/FrontEnd/Gatsby/Advanced/performance';
import PluginsExtensibility from '@/navigation/individual/modularized/FrontEnd/Gatsby/Advanced/pluginsExtensibility';
import SecuritySEO from '@/navigation/individual/modularized/FrontEnd/Gatsby/Advanced/securitySEO';
import Deployment from '@/navigation/individual/modularized/FrontEnd/Gatsby/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Rendering,
    Performance,
    PluginsExtensibility,
    SecuritySEO,
    Deployment,
  ],
};

export default Advanced;
