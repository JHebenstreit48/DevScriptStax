import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Minify & Compression',
      path: '/css/tools/postprocessors/lightning-css/advanced/performance/minify-and-compression',
    },
    {
      name: 'Parallel & Cache',
      path: '/css/tools/postprocessors/lightning-css/advanced/performance/parallel-and-cache',
    },
  ],
};

export default Performance;
