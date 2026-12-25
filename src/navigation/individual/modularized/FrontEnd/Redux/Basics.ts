import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/Redux/Basics/fundamentals';
import ReactIntegration from '@/navigation/individual/modularized/FrontEnd/Redux/Basics/reactIntegration';
import StateReducers from '@/navigation/individual/modularized/FrontEnd/Redux/Basics/stateReducers';
import StoreSetup from '@/navigation/individual/modularized/FrontEnd/Redux/Basics/storeSetup';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ReactIntegration,
    StateReducers,
    StoreSetup,
  ],
};

export default Basics;
