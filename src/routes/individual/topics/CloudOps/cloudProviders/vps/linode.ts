import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/advanced';

const Linode: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Linode;
