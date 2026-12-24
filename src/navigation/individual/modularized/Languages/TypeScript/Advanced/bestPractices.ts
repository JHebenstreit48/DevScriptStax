import type { Subpage } from '@/types/navigation';

import Tooling from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/bestPractices/tooling';
import Patterns from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/bestPractices/patterns';

const BestPractices: Subpage = {
  name: 'Best Practices',
  subpages: [
    Tooling,
    Patterns,
  ],
};

export default BestPractices;
