import type { Subpage } from '@/types/navigation';

import OOP from '@/navigation/individual/modularized/Languages/PHP/Advanced/oop';
import Namespaces from '@/navigation/individual/modularized/Languages/PHP/Advanced/namespaces';
import ErrorHandling from '@/navigation/individual/modularized/Languages/PHP/Advanced/errorHandling';
import Modern from '@/navigation/individual/modularized/Languages/PHP/Advanced/modern';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    OOP,
    Namespaces,
    ErrorHandling,
    Modern,
  ],
};

export default Advanced;
