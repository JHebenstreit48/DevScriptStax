import type { Subpage } from '@/types/navigation';

const PerformanceTuning: Subpage = {
  name: 'Performance & Tuning',
  subpages: [
    {
      name: 'Optimization Techniques',
      path: '/nginx/advanced/performance-tuning/optimization-techniques',
    },
    {
      name: 'Keep-Alive & Timeouts',
      path: '/nginx/advanced/performance-tuning/keep-alive-timeouts',
    },
  ],
};

export default PerformanceTuning;
