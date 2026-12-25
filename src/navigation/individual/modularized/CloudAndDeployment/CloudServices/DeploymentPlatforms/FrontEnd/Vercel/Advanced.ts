import type { Subpage } from '@/types/navigation';

import FunctionsEdge from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/functionsEdge';
import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/performance';
import Monorepos from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/monorepos';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/workflows';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/security';
import TeamsSSO from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced/teamsSSO';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    FunctionsEdge,
    Performance,
    Monorepos,
    Workflows,
    Security,
    TeamsSSO,
  ],
};

export default Advanced;
