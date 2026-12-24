import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/HetznerCloud/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/HetznerCloud/Basics/coreServices';
import Networking from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/HetznerCloud/Basics/networking';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    Networking,
  ],
};

export default Basics;
