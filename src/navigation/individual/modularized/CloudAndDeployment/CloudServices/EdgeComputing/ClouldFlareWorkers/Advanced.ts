import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Advanced/performance';
import SecurityAccess from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Advanced/securityAccess';
import DurableObjects from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Advanced/durableObjects';
import Integrations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Advanced/integrations';
import CostScaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Advanced/costScaling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    SecurityAccess,
    DurableObjects,
    Integrations,
    CostScaling,
  ],
};

export default Advanced;
