import type { Subpage } from '@/types/navigation';

import BootBasics from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics';
import BootAdvanced from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Advanced';

const SpringBoot: Subpage = {
  name: 'Spring Boot',
  subpages: [
    BootBasics,
    BootAdvanced,
  ],
};

export default SpringBoot;
