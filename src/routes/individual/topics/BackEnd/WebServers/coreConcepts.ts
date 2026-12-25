import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced';

const CoreConcepts: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default CoreConcepts;
