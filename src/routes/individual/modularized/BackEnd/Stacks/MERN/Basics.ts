import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics/Fundamentals';
import ProjectSetup from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics/ProjectSetup';
import APIAndDataFlow from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics/APIAndDataFlow';
import Auth from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics/Auth';
import Deployment from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Basics/Deployment';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ProjectSetup,
  ...APIAndDataFlow,
  ...Auth,
  ...Deployment,
];

export default Basics;
