import { RouteObject } from "react-router-dom";

import Fundamentals from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Basics/Fundamentals';
import SqlBasics from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Basics/sqlBasics';
import Querying from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Basics/querying';
import Joins from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Basics/joins';

const Basics: RouteObject[] = [
    ...Fundamentals,
    ...SqlBasics,
    ...Querying,
    ...Joins,
];

export default Basics;