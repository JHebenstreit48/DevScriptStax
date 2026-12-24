import type { Subpage } from '@/types/navigation';

const Perf: Subpage = {
  name: 'Perf & Code Split',
  subpages: [
    {
      name: 'Caching & Minify',
      path: '/tools/bundling/webpack/advanced/perf/caching-minify',
    },
    {
      name: 'Code Splitting',
      path: '/tools/bundling/webpack/advanced/perf/code-splitting',
    },
  ],
};

export default Perf;
