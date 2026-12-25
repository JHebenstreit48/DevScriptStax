import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced';

const Digitalocean: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Digitalocean;
