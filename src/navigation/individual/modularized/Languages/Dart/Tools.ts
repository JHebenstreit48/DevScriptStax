import type { Subpage } from '@/types/navigation';

import CLI from '@/navigation/individual/modularized/Languages/Dart/Tools/cli';
import PackageMgmt from '@/navigation/individual/modularized/Languages/Dart/Tools/packageMgmt';
import IDE from '@/navigation/individual/modularized/Languages/Dart/Tools/ide';
import AnalyzerAndLints from '@/navigation/individual/modularized/Languages/Dart/Tools/analyzerAndLints';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    CLI,
    PackageMgmt,
    IDE,
    AnalyzerAndLints,
  ],
};

export default Tools;
