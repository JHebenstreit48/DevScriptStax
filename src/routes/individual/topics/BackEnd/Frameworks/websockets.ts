import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/basics';
import Advanced from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/advanced';

const Websockets: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Websockets;
