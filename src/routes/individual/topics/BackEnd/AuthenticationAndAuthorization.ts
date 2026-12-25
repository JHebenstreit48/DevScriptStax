import { RouteObject } from "react-router-dom";

import Authentication from '@/routes/individual/topics/BackEnd/AuthenticationAndAuthorization/Authentication';
import Authorization from '@/routes/individual/topics/BackEnd/AuthenticationAndAuthorization/authorization';

const APIs: RouteObject[] = [
    ...Authentication,
    ...Authorization,
];

export default APIs;