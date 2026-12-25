import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Basics/coreServices';
import IAMNetworking from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Enterprise/IBMCloud/Basics/iamNetworking';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    IAMNetworking,
  ],
};

export default Basics;
