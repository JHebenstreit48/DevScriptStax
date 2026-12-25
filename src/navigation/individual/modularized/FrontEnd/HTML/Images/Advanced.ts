import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/FrontEnd/HTML/Images/Advanced/performance';
import Delivery from '@/navigation/individual/modularized/FrontEnd/HTML/Images/Advanced/delivery';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Delivery,
  ],
};

export default Advanced;
