import { RouteObject } from 'react-router-dom';

import TestOptimization from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/TestOptimization';
import CICDIntegration from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/CICDIntegration';
import AdvancedScenarios from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/AdvancedScenarios';

const Advanced: RouteObject[] = [
  ...TestOptimization,
  ...CICDIntegration,
  ...AdvancedScenarios,
];

export default Advanced;
