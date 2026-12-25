import type { Subpage } from '@/types/navigation';

const Perf: Subpage = {
  name: 'Perf & Dedup',
  subpages: [
    {
      name: 'Global Store Perf',
      path: '/tools/package-management/pnpm/advanced/perf/global-store',
    },
    {
      name: 'Deduplicate & Overrides',
      path: '/tools/package-management/pnpm/advanced/perf/dedupe-overrides',
    },
  ],
};

export default Perf;
