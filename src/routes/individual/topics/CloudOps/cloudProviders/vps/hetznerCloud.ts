import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced';

const HetznerCloud: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default HetznerCloud;
