import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/FrontEnd/HTML/images/basics';
import Advanced from '@/routes/individual/modularized/FrontEnd/HTML/images/advanced';

const Images: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Images;
