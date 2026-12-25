import { RouteObject } from 'react-router-dom';

import Customization from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/Customization';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/Performance';
import CIAndAutomation from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/CIAndAutomation';
import QualityAndSecurity from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/QualityAndSecurity';

const Advanced: RouteObject[] = [
  ...Customization,
  ...Performance,
  ...CIAndAutomation,
  ...QualityAndSecurity,
];

export default Advanced;
