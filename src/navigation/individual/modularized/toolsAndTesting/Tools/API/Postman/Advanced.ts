import type { Subpage } from '@/types/navigation';

import Automation from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Postman/Advanced/automation';
import Mocking from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Postman/Advanced/mocking';
import Portability from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Postman/Advanced/portability';
import Protocols from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Postman/Advanced/protocols';
import Security from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Postman/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Automation,
    Mocking,
    Portability,
    Protocols,
    Security,
  ],
};

export default Advanced;
