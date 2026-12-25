import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/Languages/Python/Basics';
import Advanced from '@/routes/individual/modularized/Languages/Python/Advanced';

const Python: RouteObject[] = [
  ...Basics,
  ...Advanced,
];
export default Python;