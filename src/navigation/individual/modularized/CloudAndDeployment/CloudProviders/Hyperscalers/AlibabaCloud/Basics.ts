import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Basics/coreServices';
import NetworkingIAM from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/AlibabaCloud/Basics/networkingIAM';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    NetworkingIAM,
  ],
};

export default Basics;
