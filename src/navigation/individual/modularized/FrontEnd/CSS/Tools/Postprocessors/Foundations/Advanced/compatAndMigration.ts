import type { Subpage } from '@/types/navigation';

const CompatAndMigration: Subpage = {
  name: 'Compat & Migration',
  subpages: [
    {
      name: 'PostCSS 8+ & ESM',
      path: '/css/tools/postprocessors/advanced/compat-and-migration/postcss-8-and-esm',
    },
    {
      name: 'Legacy Build Migration',
      path: '/css/tools/postprocessors/advanced/compat-and-migration/legacy-build-migration',
    },
  ],
};

export default CompatAndMigration;
