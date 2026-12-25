import type { Subpage } from '@/types/navigation';

import FunctionsEdge from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/functionsEdge';
import PerformanceCaching from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/performanceCaching';
import WorkflowsCI from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/workflowsCI';
import PluginsExtensibility from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/pluginsExtensibility';
import SecurityAccess from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/securityAccess';
import EnterpriseTeams from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Advanced/enterpriseTeams';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    FunctionsEdge,
    PerformanceCaching,
    WorkflowsCI,
    PluginsExtensibility,
    SecurityAccess,
    EnterpriseTeams,
  ],
};

export default Advanced;
