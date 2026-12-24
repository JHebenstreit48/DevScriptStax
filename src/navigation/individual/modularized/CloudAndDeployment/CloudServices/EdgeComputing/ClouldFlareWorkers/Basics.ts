import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/runtimeConfig';
import DataBindings from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/dataBindings';
import Routing from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/routing';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/deploys';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/ClouldFlareWorkers/Basics/observability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    RuntimeConfig,
    DataBindings,
    Routing,
    Deploys,
    Observability,
  ],
};

export default Basics;
