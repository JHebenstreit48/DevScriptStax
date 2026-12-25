import { RouteObject } from 'react-router-dom';

import Kubernetes from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/kubernetes';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/automation';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Kubernetes,
  ...Automation,
  ...Deployment,
];

export default Advanced;
