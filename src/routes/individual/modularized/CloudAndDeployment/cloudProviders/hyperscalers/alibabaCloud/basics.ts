import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices';
import NetworkingIAM from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/networkingIAM';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...NetworkingIAM,
];

export default Basics;
