import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices';
import Networking from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/networking';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Networking,
];

export default Basics;
