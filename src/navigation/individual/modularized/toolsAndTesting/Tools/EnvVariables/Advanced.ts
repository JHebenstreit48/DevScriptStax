import type { Subpage } from '@/types/navigation';

import SecurityAndSecrets from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Advanced/securityAndSecrets';
import CIAndDeploy from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Advanced/ciAndDeploy';
import ValidationAndTypes from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Advanced/validationAndTypes';
import Patterns from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Advanced/patterns';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SecurityAndSecrets,
    CIAndDeploy,
    ValidationAndTypes,
    Patterns,
  ],
};

export default Advanced;
