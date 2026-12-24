import type { Subpage } from '@/types/navigation';

import Basics from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics';
import Advanced from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Basics,
    Advanced,
  ],
};

export default Testing;
