import type { Subpage } from '@/types/navigation';

const Debugging: Subpage = {
  name: 'Debugging',
  subpages: [
    {
      name: 'Timeline & Console',
      path: '/tools/api/insomnia/basics/debugging/timeline-console',
    },
    {
      name: 'Troubleshoot',
      path: '/tools/api/insomnia/basics/debugging/troubleshoot',
    },
  ],
};

export default Debugging;
