import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/setup';
import Projects from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/projects';
import Functions from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/functions';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Basics/deploys';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Projects,
    Functions,
    Deploys,
  ],
};

export default Basics;
