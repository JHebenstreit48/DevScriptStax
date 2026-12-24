import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced/performance';
import NetworkingSecurity from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced/networkingSecurity';
import Integrations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced/integrations';
import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced/architecture';
import CostScaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced/costScaling';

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
