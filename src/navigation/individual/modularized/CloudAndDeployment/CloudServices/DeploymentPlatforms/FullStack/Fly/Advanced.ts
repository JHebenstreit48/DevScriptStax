import type { Subpage } from '@/types/navigation';

import MultiRegion from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/multiRegion';
import PrivateNetworking from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/privateNetworking';
import Databases from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/databases';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/workflows';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Fly/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    MultiRegion,
    PrivateNetworking,
    Databases,
    Workflows,
    Security,
  ],
};

export default Advanced;
