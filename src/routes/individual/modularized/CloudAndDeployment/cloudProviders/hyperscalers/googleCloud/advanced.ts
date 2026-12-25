import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture';
import InfrastructureAsCode from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/infrastructureAsCode';
import DataAI from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/dataAI';
import Security from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/security';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...InfrastructureAsCode,
  ...DataAI,
  ...Security,
  ...Deployment,
];

export default Advanced;
