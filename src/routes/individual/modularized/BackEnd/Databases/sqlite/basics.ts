import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/Databases/sqlite/basics/fundamentals';
import SqlBasics from '@/routes/individual/modularized/BackEnd/Databases/sqlite/basics/sqlBasics';
import Using from '@/routes/individual/modularized/BackEnd/Databases/sqlite/basics/using';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...SqlBasics,
  ...Using,
];

export default Basics;
