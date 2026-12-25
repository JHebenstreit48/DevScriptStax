import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/Databases/Redis/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced';

const Redis: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Redis;
