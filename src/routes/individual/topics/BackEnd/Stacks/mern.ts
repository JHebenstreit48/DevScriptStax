import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced';

const MERN: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default MERN;
