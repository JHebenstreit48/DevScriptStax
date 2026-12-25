import type { Subpage } from '@/types/navigation';

const Optimization: Subpage = {
  name: 'Optimization',
  subpages: [
    {
      name: 'Minify (cssnano / csso)',
      path: '/css/tools/postprocessors/basics/optimization/minify-cssnano-csso',
    },
    {
      name: 'Purge & Tree-Shake',
      path: '/css/tools/postprocessors/basics/optimization/purge-and-tree-shake',
    },
  ],
};

export default Optimization;
