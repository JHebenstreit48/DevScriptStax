import type { Subpage } from '@/types/navigation';

import MainBasics from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Basics';
import MainAdvanced from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Advanced';

const SpringMain: Subpage = {
  name: 'Spring Main',
  subpages: [
    MainBasics,
    MainAdvanced,
  ],
};

export default SpringMain;
