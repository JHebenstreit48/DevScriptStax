import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/advanced';

const Scaleway: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Scaleway;
