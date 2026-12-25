import { RouteObject } from 'react-router-dom';

import Networking from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/Networking';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/Workflows';
import Persistence from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/Persistence';
import Scaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/Scaling';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/Security';
import CostControls from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced/CostControls';

const Advanced: RouteObject[] = [
  ...Networking,
  ...Workflows,
  ...Persistence,
  ...Scaling,
  ...Security,
  ...CostControls,
];

export default Advanced;
