import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Timelines & Records',
      path: '/safari-web-inspector/advanced/performance/timelines-and-records',
    },
    {
      name: 'Frames & Jank',
      path: '/safari-web-inspector/advanced/performance/frames-and-jank',
    },
  ],
};

export default Performance;
