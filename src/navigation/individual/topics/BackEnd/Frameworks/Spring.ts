import type { Subpage } from '@/types/navigation';

import SpringBoot from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot';
import SpringMain from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain';

const Spring: Subpage = {
  name: 'Spring',
  subpages: [
    SpringBoot,
    SpringMain,
  ],
};

export default Spring;
