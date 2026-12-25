import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Basics/authoring';
import FixturesNetwork from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Basics/fixturesNetwork';
import Running from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Basics/running';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    FixturesNetwork,
    Running,
  ],
};

export default Basics;
