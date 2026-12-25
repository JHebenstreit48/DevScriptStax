import type { Subpage } from '@/types/navigation';

import Kubernetes from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Advanced/kubernetes';
import Serverless from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Advanced/serverless';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Advanced/automation';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Kubernetes,
    Serverless,
    Automation,
  ],
};

export default Advanced;
