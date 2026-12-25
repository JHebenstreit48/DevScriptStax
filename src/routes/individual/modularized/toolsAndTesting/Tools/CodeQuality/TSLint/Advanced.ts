import { RouteObject } from 'react-router-dom';

import Customization from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/Customization';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/Performance';
import CIAndMonorepos from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/CIAndMonorepos';
import Migration from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/Migration';

const Advanced: RouteObject[] = [
  ...Customization,
  ...Performance,
  ...CIAndMonorepos,
  ...Migration,
];

export default Advanced;
