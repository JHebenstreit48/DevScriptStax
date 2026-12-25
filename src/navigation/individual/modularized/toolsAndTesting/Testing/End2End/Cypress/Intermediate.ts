import type { Subpage } from '@/types/navigation';

import TestWritingPatterns from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/testWritingPatterns';
import UtilitiesAndNavigation from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/utilitiesAndNavigation';
import OrganizingTests from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/organizingTests';

const CypressIntermediate: Subpage = {
  name: 'Intermediate',
  subpages: [
    TestWritingPatterns,
    UtilitiesAndNavigation,
    OrganizingTests,
  ],
};

export default CypressIntermediate;
