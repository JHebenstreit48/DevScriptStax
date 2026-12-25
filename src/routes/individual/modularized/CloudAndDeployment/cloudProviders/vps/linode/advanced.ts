import { RouteObject } from 'react-router-dom';

import Kubernetes from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/advanced/kubernetes';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/advanced/automation';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Kubernetes,
  ...Automation,
  ...Deployment,
];

export default Advanced;
