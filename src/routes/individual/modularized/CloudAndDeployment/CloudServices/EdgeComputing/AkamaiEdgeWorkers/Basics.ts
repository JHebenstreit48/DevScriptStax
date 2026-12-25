import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/Setup';
import RuntimeAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/RuntimeAndConfig';
import DataAndState from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/DataAndState';
import Routing from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/Routing';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/Deploys';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics/Observability';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...RuntimeAndConfig,
  ...DataAndState,
  ...Routing,
  ...Deploys,
  ...Observability,
];

export default Basics;
