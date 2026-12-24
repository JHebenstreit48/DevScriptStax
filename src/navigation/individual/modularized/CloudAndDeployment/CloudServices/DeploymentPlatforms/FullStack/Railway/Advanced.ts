import type { Subpage } from '@/types/navigation';

import Networking from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/networking';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/workflows';
import Persistence from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/persistence';
import Scaling from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/scaling';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/security';
import CostControls from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/costControls';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Networking,
    Workflows,
    Persistence,
    Scaling,
    Security,
    CostControls,
  ],
};

export default Advanced;
