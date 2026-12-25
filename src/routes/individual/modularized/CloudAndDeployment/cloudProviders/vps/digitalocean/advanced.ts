import { RouteObject } from 'react-router-dom';

import Kubernetes from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/kubernetes';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/automation';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Kubernetes,
  ...Automation,
  ...Deployment,
];

export default Advanced;
