import type { Subpage } from '@/types/navigation';

import Integration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Advanced/integration';
import Theming from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Advanced/theming';
import SSRAndCodeSplit from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Advanced/ssrAndCodeSplit';
import A11yAndTesting from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Advanced/a11yAndTesting';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Integration,
    Theming,
    SSRAndCodeSplit,
    A11yAndTesting,
  ],
};

export default Advanced;
