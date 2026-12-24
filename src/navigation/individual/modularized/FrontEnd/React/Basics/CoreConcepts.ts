import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/React/Basics/CoreConcepts/fundamentals';
import PropsAndState from '@/navigation/individual/modularized/FrontEnd/React/Basics/CoreConcepts/propsAndState';
import Forms from '@/navigation/individual/modularized/FrontEnd/React/Basics/CoreConcepts/forms';

const CoreConcepts: Subpage = {
  name: 'Core Concepts',
  subpages: [
    Fundamentals,
    PropsAndState,
    Forms,
  ],
};

export default CoreConcepts;
