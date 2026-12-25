import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/coreServices';
import NetworkingIAM from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/networkingIAM';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...NetworkingIAM,
];

export default Basics;
