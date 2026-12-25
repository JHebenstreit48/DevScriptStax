import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/Angular/Advanced/Security/fundamentals';
import AuthenticationAndAuthorization from '@/navigation/individual/modularized/FrontEnd/Angular/Advanced/Security/authenticationAndAuthorization';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    Fundamentals,
    AuthenticationAndAuthorization,
  ],
};

export default Security;
