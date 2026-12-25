import { RouteObject } from "react-router-dom";

import Fundamentals from '@/routes/individual/modularized/Languages/Python/Basics/Fundamentals';
import CoreConcepts from '@/routes/individual/modularized/Languages/Python/Basics/CoreConcepts';
import FilesAndData from '@/routes/individual/modularized/Languages/Python/Basics/filesAndData';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreConcepts,
  ...FilesAndData,
];

export default Basics;