import { RouteObject } from "react-router-dom";

import Blueprints from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Blueprints';
import SecurityAndNetworking from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/SecurityAndNetworking';
import ScalingAndReliability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ScalingAndReliability';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Observability';
import CICDAndPreviews from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/CICDAndPreviews';
import AdvancedTopics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/AdvancedTopics';

const Advanced: RouteObject[] = [
  ...Blueprints,
  ...SecurityAndNetworking,
  ...ScalingAndReliability,
  ...Observability,
  ...CICDAndPreviews,
  ...AdvancedTopics,
];

export default Advanced;