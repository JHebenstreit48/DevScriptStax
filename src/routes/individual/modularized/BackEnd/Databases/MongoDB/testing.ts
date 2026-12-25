import { RouteObject } from 'react-router-dom';

import Strategies from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/testing/strategies';
import Environments from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/testing/environments';
import DataWorkflows from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/testing/dataWorkflows';

const Testing: RouteObject[] = [
  ...Strategies,
  ...Environments,
  ...DataWorkflows,
];

export default Testing;
