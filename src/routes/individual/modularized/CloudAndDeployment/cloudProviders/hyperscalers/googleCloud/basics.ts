import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices';
import Iam from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/iam';
import Billing from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/billing';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Iam,
  ...Billing,
];

export default Basics;
