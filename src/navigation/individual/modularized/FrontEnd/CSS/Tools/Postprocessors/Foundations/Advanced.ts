import type { Subpage } from '@/types/navigation';

import PipelineDesign from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Advanced/pipelineDesign';
import PerformanceAndDebug from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Advanced/performanceAndDebug';
import SpecializedTransforms from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Advanced/specializedTransforms';
import CompatAndMigration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Advanced/compatAndMigration';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PipelineDesign,
    PerformanceAndDebug,
    SpecializedTransforms,
    CompatAndMigration,
  ],
};

export default Advanced;
