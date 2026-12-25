import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/runtimeConfig';
import DataState from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/dataState';
import Routing from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/routing';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/deploys';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamiEdgeWorkers/Basics/observability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    RuntimeConfig,
    DataState,
    Routing,
    Deploys,
    Observability,
  ],
};

export default Basics;
