import type { Subpage } from '@/types/navigation';

import Unit from '@/navigation/individual/modularized/Languages/Go/Testing/unit';
import Testify from '@/navigation/individual/modularized/Languages/Go/Testing/testify';
import Benchmarks from '@/navigation/individual/modularized/Languages/Go/Testing/benchmarks';
import Integration from '@/navigation/individual/modularized/Languages/Go/Testing/integration';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Unit,
    Testify,
    Benchmarks,
    Integration,
  ],
};

export default Testing;
