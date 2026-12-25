import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/Databases/sqlite/basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/sqlite/advanced';

const Sqlite: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Sqlite;
