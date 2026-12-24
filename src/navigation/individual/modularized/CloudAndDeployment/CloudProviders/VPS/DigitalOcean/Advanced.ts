import type { Subpage } from '@/types/navigation';

import Kubernetes from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/DigitalOcean/Advanced/kubernetes';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/DigitalOcean/Advanced/automation';
import Deployment from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/DigitalOcean/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Kubernetes,
    Automation,
    Deployment,
  ],
};

export default Advanced;
