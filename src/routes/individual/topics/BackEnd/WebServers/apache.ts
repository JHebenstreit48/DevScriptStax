import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Advanced';

const Apache: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Apache;
