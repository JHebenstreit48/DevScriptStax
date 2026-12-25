import { RouteObject } from 'react-router-dom';

import Kubernetes from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/kubernetes';
import Serverless from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/serverless';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/automation';

const Advanced: RouteObject[] = [
  ...Kubernetes,
  ...Serverless,
  ...Automation,
];

export default Advanced;
