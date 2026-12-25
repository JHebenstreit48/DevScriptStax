import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/basics/coreServices';
import Networking from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/vps/linode/basics/networking';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Networking,
];

export default Basics;
