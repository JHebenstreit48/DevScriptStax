import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/Databases/Redis/Basics/Fundamentals';
import DataStructures from '@/routes/individual/modularized/BackEnd/Databases/Redis/Basics/DataStructures';
import WorkingWithData from '@/routes/individual/modularized/BackEnd/Databases/Redis/Basics/WorkingWithData';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...DataStructures,
  ...WorkingWithData,
];

export default Basics;
