import { RouteObject } from 'react-router-dom';

import Pytest from '@/routes/individual/topics/toolsAndTesting/Testing/unit/pytest';
import Rspec from '@/routes/individual/topics/toolsAndTesting/Testing/unit/rspec';
import Phpunit from '@/routes/individual/topics/toolsAndTesting/Testing/unit/phpunit';

const Unit: RouteObject[] = [
  ...Pytest,
  ...Rspec,
  ...Phpunit,
];

export default Unit;
