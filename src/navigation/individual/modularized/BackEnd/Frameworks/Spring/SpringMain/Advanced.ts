import type { Subpage } from '@/types/navigation';

import ContextProfiles from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Advanced/contextProfiles';
import AOPAdvanced from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Advanced/aopAdvanced';
import ResourcesSpEL from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Advanced/resourcesSpEL';
import Events from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Advanced/events';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ContextProfiles,
    AOPAdvanced,
    ResourcesSpEL,
    Events,
  ],
};

export default Advanced;
