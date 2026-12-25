import { RouteObject } from 'react-router-dom';

import SecurityAndSecrets from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/advanced/securityAndSecrets';
import CiAndDeploy from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/advanced/ciAndDeploy';
import ValidationAndTypes from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/advanced/validationAndTypes';
import Patterns from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/advanced/patterns';

const Advanced: RouteObject[] = [
  ...SecurityAndSecrets,
  ...CiAndDeploy,
  ...ValidationAndTypes,
  ...Patterns,
];

export default Advanced;
