import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Advanced/architecture';
import InfrastructureAsCode from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Advanced/infrastructureAsCode';
import DataAI from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Advanced/dataAI';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Advanced/security';
import Deployment from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    InfrastructureAsCode,
    DataAI,
    Security,
    Deployment,
  ],
};

export default Advanced;
