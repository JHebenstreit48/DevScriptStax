import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Advanced';

const Authorization: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Authorization;
