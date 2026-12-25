import type { Subpage } from '@/types/navigation';

import WebFrameworks from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authentication/Advanced/webFrameworks';
import Security from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authentication/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    WebFrameworks,
    Security,
  ],
};

export default Advanced;
