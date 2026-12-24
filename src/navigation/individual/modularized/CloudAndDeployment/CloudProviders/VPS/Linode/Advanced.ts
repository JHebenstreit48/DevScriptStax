import type { Subpage } from '@/types/navigation';

import Kubernetes from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Linode/Advanced/kubernetes';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Linode/Advanced/automation';
import Deployment from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Linode/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Kubernetes,
    Automation,
    Deployment,
  ],
};

export default Advanced;
