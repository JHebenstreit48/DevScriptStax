import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced';

const Firebase: RouteObject[] = [
    ...Basics,
    ...Advanced,
];

export default Firebase;