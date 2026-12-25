import type { Subpage } from '@/types/navigation';

import Design from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authorization/Advanced/design';
import Audit from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authorization/Advanced/audit';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Design,
    Audit,
  ],
};

export default Advanced;
