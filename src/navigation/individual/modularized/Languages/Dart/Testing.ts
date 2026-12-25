import type { Subpage } from '@/types/navigation';

import Unit from '@/navigation/individual/modularized/Languages/Dart/Testing/unit';
import FakesAndMocks from '@/navigation/individual/modularized/Languages/Dart/Testing/fakesAndMocks';
import Integration from '@/navigation/individual/modularized/Languages/Dart/Testing/integration';
import Quality from '@/navigation/individual/modularized/Languages/Dart/Testing/quality';

const Testing: Subpage = {
  name: 'Testing',
  subpages: [
    Unit,
    FakesAndMocks,
    Integration,
    Quality,
  ],
};

export default Testing;
