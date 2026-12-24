import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/runtimeConfig';
import Triggers from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/triggers';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/deploys';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/observability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    RuntimeConfig,
    Triggers,
    Deploys,
    Observability,
  ],
};

export default Basics;
