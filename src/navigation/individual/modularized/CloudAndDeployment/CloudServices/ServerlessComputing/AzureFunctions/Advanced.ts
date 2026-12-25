import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/performance';
import NetworkingSecurity from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/networkingSecurity';
import Integrations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/integrations';
import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/architecture';
import CostScaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/costScaling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    NetworkingSecurity,
    Integrations,
    Architecture,
    CostScaling,
  ],
};

export default Advanced;
