import type { Subpage } from '@/types/navigation';

import AIData from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Advanced/aiData';
import Kubernetes from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Advanced/kubernetes';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Advanced/automation';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AIData,
    Kubernetes,
    Automation,
  ],
};

export default Advanced;
