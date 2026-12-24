import type { Subpage } from '@/types/navigation';

const PerformanceTuning: Subpage = {
  name: 'Performance & Tuning',
  subpages: [
    {
      name: 'MPMs & Concurrency',
      path: '/apache/advanced/performance-tuning/mpms-concurrency',
    },
    {
      name: 'Caching & Compression',
      path: '/apache/advanced/performance-tuning/caching-compression',
    },
    {
      name: 'Keep-Alive & Timeouts',
      path: '/apache/advanced/performance-tuning/keep-alive-timeouts',
    },
    {
      name: 'Optimization Techniques',
      path: '/apache/advanced/performance-tuning/optimization-techniques',
    },
  ],
};

export default PerformanceTuning;
