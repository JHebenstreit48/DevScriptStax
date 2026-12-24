import type { Subpage } from '@/types/navigation';

import CLI from '@/navigation/individual/modularized/Languages/Go/Tools/cli';
import Quality from '@/navigation/individual/modularized/Languages/Go/Tools/quality';
import IDE from '@/navigation/individual/modularized/Languages/Go/Tools/ide';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    CLI,
    Quality,
    IDE,
  ],
};

export default Tools;
