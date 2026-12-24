import type { Subpage } from '@/types/navigation';

import Theming from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Advanced/theming';
import Plugins from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Advanced/plugins';
import Composition from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Advanced/composition';
import Performance from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Advanced/performance';
import Integration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Advanced/integration';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Theming,
    Plugins,
    Composition,
    Performance,
    Integration,
  ],
};

export default Advanced;
