import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Basics';
import Intermediate from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Intermediate';
import Tools from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Tools';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced';
import Testing from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/testing';

const MongoDB: RouteObject[] = [
    ...Basics,
    ...Intermediate,
    ...Tools,
    ...Advanced,
    ...Testing,
];

export default MongoDB;