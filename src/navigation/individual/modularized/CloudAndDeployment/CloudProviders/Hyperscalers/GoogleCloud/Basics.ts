import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Basics/fundamentals';
import CoreServices from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Basics/coreServices';
import IAM from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Basics/iam';
import Billing from '@/navigation/individual/modularized/CloudAndDeployment/CloudProviders/Hyperscalers/GoogleCloud/Basics/billing';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreServices,
    IAM,
    Billing,
  ],
};

export default Basics;
