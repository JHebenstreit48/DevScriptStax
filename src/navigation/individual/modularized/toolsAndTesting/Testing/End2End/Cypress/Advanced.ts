import type { Subpage } from '@/types/navigation';

import TestOptimization from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/testOptimization';
import CICDIntegration from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/ciCDIntegration';
import AdvancedScenarios from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Advanced/advancedScenarios';

const CypressAdvanced: Subpage = {
  name: 'Advanced',
  subpages: [
    TestOptimization,
    CICDIntegration,
    AdvancedScenarios,
  ],
};

export default CypressAdvanced;
