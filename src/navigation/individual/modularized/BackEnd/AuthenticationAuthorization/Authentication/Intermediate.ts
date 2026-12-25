import type { Subpage } from '@/types/navigation';

import OAuthOIDC from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authentication/Intermediate/oauthOIDC';
import Methods from '@/navigation/individual/modularized/BackEnd/AuthenticationAuthorization/Authentication/Intermediate/methods';

const Intermediate: Subpage = {
  name: 'Intermediate',
  subpages: [
    OAuthOIDC,
    Methods,
  ],
};

export default Intermediate;
