import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/setup';
import Authoring from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/authoring';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/deploys';
import AssetsPipelines from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics/assetsPipelines';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Authoring,
    Deploys,
    AssetsPipelines,
  ],
};

export default Basics;
