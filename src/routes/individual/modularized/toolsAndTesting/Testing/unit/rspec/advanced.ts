import { RouteObject } from 'react-router-dom';

import SharedBehaviour from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/advanced/sharedBehaviour';
import Configuration from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/advanced/configuration';
import Frameworks from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/advanced/frameworks';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/advanced/performance';

const Advanced: RouteObject[] = [
  ...SharedBehaviour,
  ...Configuration,
  ...Frameworks,
  ...Performance,
];

export default Advanced;
