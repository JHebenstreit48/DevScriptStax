import { RouteObject } from 'react-router-dom';

import OAuthOIDC from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authentication/Intermediate/OAuthOIDC';
import ModernMethods from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authentication/Intermediate/ModernMethods';

const Intermediate: RouteObject[] = [
  ...OAuthOIDC,
  ...ModernMethods,
];

export default Intermediate;
