import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices';
import Networking from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/digitalocean/basics/networking';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Networking,
];

export default Basics;
