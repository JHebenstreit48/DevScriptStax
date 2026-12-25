import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/Setup';
import RuntimeAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/RuntimeAndConfig';
import Routing from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/Routing';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/Deploys';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics/Observability';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...RuntimeAndConfig,
  ...Routing,
  ...Deploys,
  ...Observability,
];

export default Basics;
