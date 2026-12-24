import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Advanced/performance';
import Compatibility from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Advanced/compatibility';
import Transforms from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Advanced/transforms';
import Migration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Advanced/migration';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Compatibility,
    Transforms,
    Migration,
  ],
};

export default Advanced;
