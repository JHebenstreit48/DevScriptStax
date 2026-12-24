import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Basics/coreServices';
import Networking from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/VPS/Scaleway/Basics/networking';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    Networking,
  ],
};

export default Basics;
