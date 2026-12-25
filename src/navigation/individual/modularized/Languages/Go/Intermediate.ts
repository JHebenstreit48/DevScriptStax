import type { Subpage } from '@/types/navigation';

import Web from '@/navigation/individual/modularized/Languages/Go/Intermediate/web';
import Data from '@/navigation/individual/modularized/Languages/Go/Intermediate/data';
import Database from '@/navigation/individual/modularized/Languages/Go/Intermediate/database';
import Config from '@/navigation/individual/modularized/Languages/Go/Intermediate/config';

const Intermediate: Subpage = {
  name: 'Intermediate',
  subpages: [
    Web,
    Data,
    Database,
    Config,
  ],
};

export default Intermediate;
