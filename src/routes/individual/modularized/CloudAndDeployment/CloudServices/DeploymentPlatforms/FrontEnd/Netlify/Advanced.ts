import { RouteObject } from 'react-router-dom';

import FunctionsAndEdge from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/FunctionsAndEdge';
import PerformanceAndCaching from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/PerformanceAndCaching';
import WorkflowsAndCI from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/WorkflowsAndCI';
import PluginsAndExtensibility from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/PluginsAndExtensibility';
import SecurityAndAccess from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/SecurityAndAccess';
import EnterpriseAndTeams from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/EnterpriseAndTeams';

const Advanced: RouteObject[] = [
  ...FunctionsAndEdge,
  ...PerformanceAndCaching,
  ...WorkflowsAndCI,
  ...PluginsAndExtensibility,
  ...SecurityAndAccess,
  ...EnterpriseAndTeams,
];

export default Advanced;
