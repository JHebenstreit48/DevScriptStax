import type { Subpage } from '@/types/navigation';

import MiddlewareAsync from '@/navigation/individual/modularized/FrontEnd/Redux/Intermediate/middlewareAsync';
import RTKQuery from '@/navigation/individual/modularized/FrontEnd/Redux/Intermediate/rtkQuery';
import Selectors from '@/navigation/individual/modularized/FrontEnd/Redux/Intermediate/selectors';
import TypeScript from '@/navigation/individual/modularized/FrontEnd/Redux/Intermediate/typescript';

const Intermediate: Subpage = {
  name: 'Intermediate',
  subpages: [
    MiddlewareAsync,
    RTKQuery,
    Selectors,
    TypeScript,
  ],
};

export default Intermediate;
