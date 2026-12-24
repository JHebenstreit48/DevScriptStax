import type { Subpage } from '@/types/navigation';

import PagesFunctions from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/pagesFunctions';
import WorkersDO from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/workersDO';
import Performance from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/performance';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/security';
import Workflows from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/CloudflarePages/Advanced/workflows';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PagesFunctions,
    WorkersDO,
    Performance,
    Security,
    Workflows,
  ],
};

export default Advanced;
