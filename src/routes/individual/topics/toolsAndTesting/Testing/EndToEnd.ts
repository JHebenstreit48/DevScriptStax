import { RouteObject } from 'react-router-dom';

import Cypress from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Basics';
import Playwright from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Basics';
import Intermediate from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced';
import PlaywrightAdvanced from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced';

const EndToEnd: RouteObject[] = [
...Cypress,
...Playwright,
  ...Intermediate,
  ...Advanced,
  ...PlaywrightAdvanced,
];

export default EndToEnd;