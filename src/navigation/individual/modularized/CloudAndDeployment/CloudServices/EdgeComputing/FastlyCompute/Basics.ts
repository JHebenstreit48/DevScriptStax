import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/setup';
import RuntimeConfig from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/runtimeConfig';
import Routing from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/routing';
import Deploys from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/deploys';
import Observability from '@/navigation/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/observability';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    RuntimeConfig,
    Routing,
    Deploys,
    Observability,
  ],
};

export default Basics;
