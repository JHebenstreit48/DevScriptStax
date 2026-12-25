import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/Architecture';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/Security';
import Pipelines from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/Pipelines';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/Observability';
import CostAndScaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced/CostAndScaling';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...Security,
  ...Pipelines,
  ...Observability,
  ...CostAndScaling,
];

export default Advanced;
