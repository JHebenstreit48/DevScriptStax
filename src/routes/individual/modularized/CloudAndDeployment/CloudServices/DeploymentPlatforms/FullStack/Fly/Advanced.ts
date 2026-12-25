import { RouteObject } from 'react-router-dom';

import MultiRegion from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/MultiRegion';
import PrivateNetworking from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/PrivateNetworking';
import Databases from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/Databases';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/Workflows';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/Security';

const Advanced: RouteObject[] = [
  ...MultiRegion,
  ...PrivateNetworking,
  ...Databases,
  ...Workflows,
  ...Security,
];

export default Advanced;
