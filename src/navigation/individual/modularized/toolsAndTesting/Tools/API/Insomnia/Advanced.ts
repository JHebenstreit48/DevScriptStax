import type { Subpage } from '@/types/navigation';

import InsoCI from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/insoCI';
import Portability from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/portability';
import Extensibility from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/extensibility';
import Protocols from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/protocols';
import Security from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/security';
import Mocking from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Advanced/mocking';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    InsoCI,
    Portability,
    Extensibility,
    Protocols,
    Security,
    Mocking,
  ],
};

export default Advanced;
