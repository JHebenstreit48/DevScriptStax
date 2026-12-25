import type { Subpage } from '@/types/navigation';

import Plugins from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/plugins';
import Packaging from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/packaging';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/workflows';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/security';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/observability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Plugins,
    Packaging,
    Workflows,
    Security,
    Observability,
  ],
};

export default Advanced;
