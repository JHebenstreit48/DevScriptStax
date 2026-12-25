import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Basics/Fundamentals';
import PoliciesAndAccess from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authorization/Basics/PoliciesAndAccess';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...PoliciesAndAccess,
];

export default Basics;
