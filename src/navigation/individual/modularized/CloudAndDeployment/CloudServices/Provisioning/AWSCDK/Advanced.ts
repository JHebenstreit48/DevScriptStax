import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/architecture';
import Security from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/security';
import Optimization from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/optimization';
import Testing from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/testing';
import MultiEnv from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/multiEnv';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Security,
    Optimization,
    Testing,
    MultiEnv,
  ],
};

export default Advanced;
