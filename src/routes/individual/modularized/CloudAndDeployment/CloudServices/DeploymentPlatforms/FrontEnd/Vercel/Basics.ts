import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/Setup';
import ProjectsAndEnv from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/ProjectsAndEnv';
import BuildsAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/BuildsAndConfig';
import Routing from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/Routing';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/Deploys';
import Monitoring from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics/Monitoring';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...ProjectsAndEnv,
  ...BuildsAndConfig,
  ...Routing,
  ...Deploys,
  ...Monitoring,
];

export default Basics;
