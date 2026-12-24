import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Basics/coreServices';
import NetworkingIAM from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/OracleCloud/Basics/networkingIAM';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    NetworkingIAM,
  ],
};

export default Basics;
