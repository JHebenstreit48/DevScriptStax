import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/FrontEnd/HTML/Basics';
import Advanced from '@/routes/individual/modularized/FrontEnd/HTML/Advanced';
import Images from '@/routes/individual/topics/FrontEnd/HTML/images';

const HTML: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Images,
];
export default HTML;
