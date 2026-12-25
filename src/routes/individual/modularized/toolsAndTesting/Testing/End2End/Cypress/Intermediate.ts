import { RouteObject } from 'react-router-dom';

import TestWritingPatterns from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/TestWritingPatterns';
import UtilitiesAndNavigation from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/UtilitiesAndNavigation';
import OrganizingTests from '@/routes/individual/modularized/toolsAndTesting/Testing/End2End/Cypress/Intermediate/OrganizingTests';

const Intermediate: RouteObject[] = [
  ...TestWritingPatterns,
  ...UtilitiesAndNavigation,
  ...OrganizingTests,
];

export default Intermediate;
