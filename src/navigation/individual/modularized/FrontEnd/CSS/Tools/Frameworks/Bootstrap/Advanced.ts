import type { Subpage } from '@/types/navigation';

import Theming from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/theming';
import JavaScript from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/javascript';
import Performance from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/performance';
import A11yAndRTL from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/a11yAndRTL';
import Components from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Theming,
    JavaScript,
    Performance,
    A11yAndRTL,
    Components,
  ],
};

export default Advanced;
