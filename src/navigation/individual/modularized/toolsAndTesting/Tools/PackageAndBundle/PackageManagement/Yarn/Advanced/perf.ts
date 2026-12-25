import type { Subpage } from '@/types/navigation';

const Perf: Subpage = {
  name: 'Perf & Cache',
  subpages: [
    {
      name: 'Offline Cache',
      path: '/tools/package-management/yarn/advanced/perf/offline-cache',
    },
    {
      name: 'Selective Installs',
      path: '/tools/package-management/yarn/advanced/perf/selective-installs',
    },
  ],
};

export default Perf;
