import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/performance';
import SecurityAccess from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/securityAccess';
import DataState from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/dataState';
import Integrations from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/integrations';
import CostScaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/costScaling';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Advanced/workflows';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    SecurityAccess,
    DataState,
    Integrations,
    CostScaling,
    Workflows,
  ],
};

export default Advanced;
