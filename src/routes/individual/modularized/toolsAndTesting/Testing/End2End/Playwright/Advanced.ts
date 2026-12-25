import { RouteObject } from 'react-router-dom';

import ParallelismAndProjects from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/ParallelismAndProjects';
import VisualAndPerf from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/VisualAndPerf';
import CIAndDebug from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/CIAndDebug';
import Patterns from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/Patterns';

const Advanced: RouteObject[] = [
  ...ParallelismAndProjects,
  ...VisualAndPerf,
  ...CIAndDebug,
  ...Patterns,
];

export default Advanced;
