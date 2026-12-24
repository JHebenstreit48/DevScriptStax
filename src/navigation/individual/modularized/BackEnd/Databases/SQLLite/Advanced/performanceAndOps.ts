import type { Subpage } from '@/types/navigation';

const PerformanceAndOps: Subpage = {
  name: 'Performance & Ops',
  subpages: [
    {
      name: 'PRAGMAs & Tuning',
      path: '/sqlite/advanced/performance-and-ops/pragmas-and-tuning',
    },
    {
      name: 'VACUUM & Maintenance',
      path: '/sqlite/advanced/performance-and-ops/vacuum-and-maintenance',
    },
    {
      name: 'Backup & Integrity',
      path: '/sqlite/advanced/performance-and-ops/backup-and-integrity',
    },
  ],
};

export default PerformanceAndOps;
