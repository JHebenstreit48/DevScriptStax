import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/basics/coreServices';
import Networking from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/scaleway/basics/networking';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Networking,
];

export default Basics;
