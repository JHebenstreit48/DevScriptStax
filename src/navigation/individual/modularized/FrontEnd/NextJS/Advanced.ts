import type { Subpage } from '@/types/navigation';

import AdvancedGroup from '@/navigation/individual/modularized/FrontEnd/NextJS/Advanced/advanced';
import Deployment from '@/navigation/individual/modularized/FrontEnd/NextJS/Advanced/deployment';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AdvancedGroup,
    Deployment,
  ],
};

export default Advanced;
