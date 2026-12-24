import type { Subpage } from '@/types/navigation';

const PerformanceEngineering: Subpage = {
  name: 'Performance Engineering',
  subpages: [
    {
      name: 'Core Web Vitals (LCP / CLS / INP) Deep Dive',
      path: '/lighthouse/core-web-vitals',
    },
    {
      name: 'Budgets & Thresholds',
      path: '/lighthouse/budgets-and-thresholds',
    },
  ],
};

export default PerformanceEngineering;
