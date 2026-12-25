import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/fundamentals';
import CoreServices from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/coreServices';
import Iam from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/iam';
import Billing from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/billing';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreServices,
  ...Iam,
  ...Billing,
];

export default Basics;
