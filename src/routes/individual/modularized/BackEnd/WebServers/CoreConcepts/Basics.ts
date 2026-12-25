import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals';
import SetupAndOps from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...SetupAndOps,
];

export default Basics;
