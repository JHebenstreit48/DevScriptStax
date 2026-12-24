import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Advanced/architecture';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Advanced/automation';
import SecurityCDN from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Advanced/securityCDN';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Automation,
    SecurityCDN,
  ],
};

export default Advanced;
