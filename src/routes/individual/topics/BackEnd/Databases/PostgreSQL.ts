import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Basics';
import Intermediate from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Intermediate';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Advanced';
import Tools from '@/routes/individual/modularized/BackEnd/Databases/PostgreSQL/Tools';

const PostgreSQL: RouteObject[] = [
    ...Basics,
    ...Intermediate,
    ...Advanced,
    ...Tools,
];

export default PostgreSQL;