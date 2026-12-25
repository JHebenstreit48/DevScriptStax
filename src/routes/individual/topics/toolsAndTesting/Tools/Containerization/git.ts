import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Advanced';

const Git: RouteObject[] = [
...Basics,
  ...Advanced,
];

export default Git;