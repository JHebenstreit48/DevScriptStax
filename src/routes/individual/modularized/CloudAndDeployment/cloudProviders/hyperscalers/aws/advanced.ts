import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/architecture';
import InfrastructureAsCode from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/infrastructureAsCode';
import Security from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/security';
import Cost from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/cost';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...InfrastructureAsCode,
  ...Security,
  ...Cost,
  ...Deployment,
];

export default Advanced;
