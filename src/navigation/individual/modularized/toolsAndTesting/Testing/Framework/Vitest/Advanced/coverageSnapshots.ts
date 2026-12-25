import type { Subpage } from '@/types/navigation';

const CoverageSnapshots: Subpage = {
  name: 'Coverage & Snapshots',
  subpages: [
    {
      name: 'Coverage',
      path: '/testing/framework/vitest/advanced/coverage-snapshots/coverage',
    },
    {
      name: 'Snapshots',
      path: '/testing/framework/vitest/advanced/coverage-snapshots/snapshots',
    },
  ],
};

export default CoverageSnapshots;
