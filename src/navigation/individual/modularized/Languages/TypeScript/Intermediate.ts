import type { Subpage } from '@/types/navigation';

import Functions from '@/navigation/individual/modularized/Languages/TypeScript/Intermediate/functions';
import Classes from '@/navigation/individual/modularized/Languages/TypeScript/Intermediate/classes';

const Intermediate: Subpage = {
  name: 'Intermediate',
  subpages: [
    Functions,
    Classes,
  ],
};

export default Intermediate;
