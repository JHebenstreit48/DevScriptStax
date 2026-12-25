import type { Subpage } from '@/types/navigation';

const MigrationAndCompat: Subpage = {
  name: 'Migration & Compat',
  subpages: [
    {
      name: 'PostCSS 8 & ESM',
      path: '/css/tools/postprocessors/postcss/advanced/migration-and-compat/postcss-8-and-esm',
    },
    {
      name: 'CSS Modules & Tailwind',
      path: '/css/tools/postprocessors/postcss/advanced/migration-and-compat/css-modules-and-tailwind',
    },
  ],
};

export default MigrationAndCompat;
