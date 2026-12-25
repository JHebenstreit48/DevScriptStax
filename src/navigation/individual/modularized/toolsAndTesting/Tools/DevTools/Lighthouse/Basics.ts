import type { Subpage } from '@/types/navigation';

import GettingStarted from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Lighthouse/Basics/gettingStarted';
import ReadingReports from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Lighthouse/Basics/readingReports';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    GettingStarted,
    ReadingReports,
  ],
};

export default Basics;
