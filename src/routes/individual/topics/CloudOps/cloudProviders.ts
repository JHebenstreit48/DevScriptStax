import { RouteObject } from 'react-router-dom';

import Hyperscalers from '@/routes/individual/topics/CloudOps/cloudProviders/hyperscalers';
import Vps from '@/routes/individual/topics/CloudOps/cloudProviders/vps';
import Enterprise from '@/routes/individual/topics/CloudOps/cloudProviders/enterprise';

const CloudProviders: RouteObject[] = [
  ...Hyperscalers,
  ...Vps,
  ...Enterprise,
];

export default CloudProviders;
