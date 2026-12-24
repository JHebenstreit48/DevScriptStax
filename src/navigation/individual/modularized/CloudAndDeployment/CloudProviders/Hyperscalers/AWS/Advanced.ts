import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AWS/Advanced/architecture';
import InfrastructureAsCode from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AWS/Advanced/infrastructureAsCode';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AWS/Advanced/security';
import Cost from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AWS/Advanced/cost';
import Deployment from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AWS/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    InfrastructureAsCode,
    Security,
    Cost,
    Deployment,
  ],
};

export default Advanced;
