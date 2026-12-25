import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced';

const Docker: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Docker;
