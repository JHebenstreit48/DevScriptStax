import { RouteObject } from 'react-router-dom';

import PagesFunctions from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/PagesFunctions';
import WorkersAndDO from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/WorkersAndDO';
import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/Performance';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/Security';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/Workflows';

const Advanced: RouteObject[] = [
  ...PagesFunctions,
  ...WorkersAndDO,
  ...Performance,
  ...Security,
  ...Workflows,
];

export default Advanced;
