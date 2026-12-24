import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Record & Analyze',
      path: '/chrome-devtools/advanced/performance/record-and-analyze',
    },
    {
      name: 'Frames & Jank',
      path: '/chrome-devtools/advanced/performance/frames-and-jank',
    },
  ],
};

export default Performance;
