import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authorization/Basics/fundamentals';
import Policies from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authorization/Basics/policies';

const AuthorizationBasics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Policies,
  ],
};

export default AuthorizationBasics;
