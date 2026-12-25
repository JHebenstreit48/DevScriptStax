import type { Subpage } from '@/types/navigation';

import PluginAuthoring from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Advanced/pluginAuthoring';
import PerformanceAndDebug from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Advanced/performanceAndDebug';
import PolyfillsAndTransforms from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Advanced/polyfillsAndTransforms';
import MigrationAndCompat from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Advanced/migrationAndCompat';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PluginAuthoring,
    PerformanceAndDebug,
    PolyfillsAndTransforms,
    MigrationAndCompat,
  ],
};

export default Advanced;
