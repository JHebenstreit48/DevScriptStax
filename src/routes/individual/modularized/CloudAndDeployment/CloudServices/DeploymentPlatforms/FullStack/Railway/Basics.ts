import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/Setup';
import Services from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/Services';
import EnvAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/EnvAndConfig';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/Deploys';
import Monitoring from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics/Monitoring';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Services,
  ...EnvAndConfig,
  ...Deploys,
  ...Monitoring,
];

export default Basics;
