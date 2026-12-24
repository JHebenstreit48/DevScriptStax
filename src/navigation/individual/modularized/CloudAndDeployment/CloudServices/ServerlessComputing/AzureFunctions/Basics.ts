import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/runtimeConfig';
import Triggers from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/triggers';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/deploys';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Basics/observability';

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
