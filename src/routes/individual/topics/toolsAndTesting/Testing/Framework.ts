import { RouteObject } from 'react-router-dom';

import Jest from '@/routes/individual/topics/toolsAndTesting/Testing/Framework/jest';
import Vitest from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest';
import Mocha from '@/routes/individual/topics/toolsAndTesting/Testing/Framework/mocha';

const Framework: RouteObject[] = [
  ...Jest,
  ...Vitest,
  ...Mocha,
];

export default Framework;