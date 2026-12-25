import type { Subpage } from '@/types/navigation';

import Basics from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Basics';
import Advanced from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Advanced';

const SQLite: Subpage = {
  name: 'SQLite',
  subpages: [
    Basics,
    Advanced,
  ],
};

export default SQLite;
