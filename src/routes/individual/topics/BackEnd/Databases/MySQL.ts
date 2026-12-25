import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced';

const MySQL: RouteObject[] = [
    ...Basics,
    ...Advanced,
];

export default MySQL;