import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Advanced/architecture';
import Automation from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Advanced/automation';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Automation,
    Security,
  ],
};

export default Advanced;
