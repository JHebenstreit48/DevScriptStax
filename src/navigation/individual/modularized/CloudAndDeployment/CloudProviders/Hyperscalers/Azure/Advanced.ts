import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/Azure/Advanced/architecture';
import InfrastructureAsCode from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/Azure/Advanced/infrastructureAsCode';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/Azure/Advanced/security';
import Deployment from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/Azure/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    InfrastructureAsCode,
    Security,
    Deployment,
  ],
};

export default Advanced;
