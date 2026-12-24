import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/architecture';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/security';
import Pipelines from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/pipelines';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/observability';
import CostScaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/costScaling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Security,
    Pipelines,
    Observability,
    CostScaling,
  ],
};

export default Advanced;
