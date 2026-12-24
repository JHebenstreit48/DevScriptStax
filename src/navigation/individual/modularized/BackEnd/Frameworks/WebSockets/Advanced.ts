import type { Subpage } from '@/types/navigation';

import UseCases from '@/navigation/individual/modularized/BackEnd/Frameworks/WebSockets/Advanced/useCases';
import Security from '@/navigation/individual/modularized/BackEnd/Frameworks/WebSockets/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    UseCases,
    Security,
  ],
};

export default Advanced;
