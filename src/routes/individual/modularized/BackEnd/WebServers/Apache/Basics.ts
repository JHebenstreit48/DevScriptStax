import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Basics/Fundamentals';
import Configuration from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Basics/Configuration';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Configuration,
];

export default Basics;
