import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Profiler (Record & Analyze)',
      path: '/firefox-devtools/advanced/performance/profiler-record-and-analyze',
    },
    {
      name: 'Frames & Markers',
      path: '/firefox-devtools/advanced/performance/frames-and-markers',
    },
  ],
};

export default Performance;
