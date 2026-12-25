import { RouteObject } from 'react-router-dom';

import FunctionsAndEdge from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/FunctionsAndEdge';
import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/Performance';
import Monorepos from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/Monorepos';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/Workflows';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/Security';
import TeamsAndSSO from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/TeamsAndSSO';

const Advanced: RouteObject[] = [
  ...FunctionsAndEdge,
  ...Performance,
  ...Monorepos,
  ...Workflows,
  ...Security,
  ...TeamsAndSSO,
];

export default Advanced;
