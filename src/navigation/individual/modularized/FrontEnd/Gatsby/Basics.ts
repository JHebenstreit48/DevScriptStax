import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/Gatsby/Basics/fundamentals';
import CoreConcepts from '@/navigation/individual/modularized/FrontEnd/Gatsby/Basics/coreConcepts';
import AssetsStyling from '@/navigation/individual/modularized/FrontEnd/Gatsby/Basics/assetsStyling';
import ConfigPlugins from '@/navigation/individual/modularized/FrontEnd/Gatsby/Basics/configPlugins';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreConcepts,
    AssetsStyling,
    ConfigPlugins,
  ],
};

export default Basics;
