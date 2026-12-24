import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Performance Tips',
      path: '/tools/vscode/advanced/perf/performance-tips',
    },
    {
      name: 'Extension Profiling',
      path: '/tools/vscode/advanced/perf/extension-profiling',
    },
  ],
};

export default Performance;
