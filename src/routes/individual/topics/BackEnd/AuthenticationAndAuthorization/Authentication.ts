import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authentication/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authentication/Advanced';
import Intermediate from '@/routes/individual/modularized/BackEnd/AuthenticationAndAuthorization/Authentication/Intermediate';

const Authentication: RouteObject[] = [
    ...Basics,
    ...Advanced,
    ...Intermediate,
];

export default Authentication;