import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices';
import IamNetworking from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/iamNetworking';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...IamNetworking,
];

export default Basics;
