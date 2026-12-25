import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/WebServers/Nginx/Advanced';

const Nginx: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Nginx;
