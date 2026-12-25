import type { Subpage } from '@/types/navigation';

const PerformanceAndMemory: Subpage = {
  name: 'Performance & Memory',
  subpages: [
    {
      name: 'Memory Optimization',
      path: '/redis/advanced/performance-and-memory/memory-optimization',
    },
    {
      name: 'Eviction Policies',
      path: '/redis/advanced/performance-and-memory/eviction-policies',
    },
    {
      name: 'Latency & Pipelining',
      path: '/redis/advanced/performance-and-memory/latency-and-pipelining',
    },
  ],
};

export default PerformanceAndMemory;
