import type { Subpage } from '@/types/navigation';

const VisualPerf: Subpage = {
  name: 'Visual & Perf',
  subpages: [
    {
      name: 'Visual Testing',
      path: '/testing/e2e/playwright/advanced/visual-perf/visual-testing',
    },
    {
      name: 'Performance',
      path: '/testing/e2e/playwright/advanced/visual-perf/performance',
    },
  ],
};

export default VisualPerf;
