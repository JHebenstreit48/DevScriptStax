import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/setup';
import Authoring from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/authoring';
import BuildDeploy from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/buildDeploy';
import LocalDev from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics/localDev';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Authoring,
    BuildDeploy,
    LocalDev,
  ],
};

export default Basics;
