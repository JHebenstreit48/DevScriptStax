import type { Subpage } from '@/types/navigation';

const Migration: Subpage = {
  name: 'Migration',
  subpages: [
    {
      name: 'From PostCSS Stack',
      path: '/css/tools/postprocessors/lightning-css/advanced/migration/from-postcss-stack',
    },
    {
      name: 'Mixed Pipelines',
      path: '/css/tools/postprocessors/lightning-css/advanced/migration/mixed-pipelines',
    },
  ],
};

export default Migration;
