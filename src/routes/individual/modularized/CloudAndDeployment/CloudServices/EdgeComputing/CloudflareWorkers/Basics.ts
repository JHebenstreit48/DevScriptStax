import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/Setup';
import RuntimeAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/RuntimeAndConfig';
import DataAndBindings from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/DataAndBindings';
import Routing from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/Routing';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/Deploys';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics/Observability';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...RuntimeAndConfig,
  ...DataAndBindings,
  ...Routing,
  ...Deploys,
  ...Observability,
];

export default Basics;
