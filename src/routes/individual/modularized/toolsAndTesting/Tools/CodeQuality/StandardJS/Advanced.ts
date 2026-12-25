import { RouteObject } from 'react-router-dom';

import Customization from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/Customization';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/Performance';
import CIAndHooks from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/CIAndHooks';
import Interoperability from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/Interoperability';

const Advanced: RouteObject[] = [
  ...Customization,
  ...Performance,
  ...CIAndHooks,
  ...Interoperability,
];

export default Advanced;
