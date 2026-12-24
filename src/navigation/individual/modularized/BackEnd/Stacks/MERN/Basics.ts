import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Basics/fundamentals';
import ProjectSetup from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Basics/projectSetup';
import APIAndDataFlow from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Basics/apiAndDataFlow';
import AuthBasics from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Basics/authBasics';
import Deployment from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Basics/deployment';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ProjectSetup,
    APIAndDataFlow,
    AuthBasics,
    Deployment,
  ],
};

export default Basics;
