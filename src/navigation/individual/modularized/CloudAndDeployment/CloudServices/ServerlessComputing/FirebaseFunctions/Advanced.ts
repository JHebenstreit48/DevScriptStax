import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/performance';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/security';
import Integrations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/integrations';
import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/architecture';
import CostQuotas from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/costQuotas';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Security,
    Integrations,
    Architecture,
    CostQuotas,
  ],
};

export default Advanced;
