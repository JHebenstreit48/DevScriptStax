import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/Security/fundamentals';
import Protection from '@/navigation/individual/modularized/Languages/JavaScript/Advanced/Security/protection';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    Fundamentals,
    Protection,
  ],
};

export default Security;
