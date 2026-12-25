import type { Subpage } from '@/types/navigation';

import Blueprints from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/blueprints';
import SecurityNetworking from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/securityNetworking';
import ScalingReliability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/scalingReliability';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/observability';
import CICD from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ciCD';
import AdvancedTopics from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/advancedTopics';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Blueprints,
    SecurityNetworking,
    ScalingReliability,
    Observability,
    CICD,
    AdvancedTopics,
  ],
};

export default Advanced;
