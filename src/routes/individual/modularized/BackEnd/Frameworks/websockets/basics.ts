import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/basics/fundamentals';
import Implementation from '@/routes/individual/modularized/BackEnd/Frameworks/websockets/basics/implementation';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Implementation,
];

export default Basics;
