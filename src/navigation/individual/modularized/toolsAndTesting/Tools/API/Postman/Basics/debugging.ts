import type { Subpage } from '@/types/navigation';

const Debugging: Subpage = {
  name: 'Debugging',
  subpages: [
    {
      name: 'Console',
      path: '/tools/api/postman/basics/debugging/console',
    },
    {
      name: 'Troubleshoot',
      path: '/tools/api/postman/basics/debugging/troubleshoot',
    },
  ],
};

export default Debugging;
