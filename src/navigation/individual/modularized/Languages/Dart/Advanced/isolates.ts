import type { Subpage } from '@/types/navigation';

const Isolates: Subpage = {
  name: 'Isolates',
  subpages: [
    {
      name: 'Basics',
      path: '/dart/advanced/isolates/basics',
    },
    {
      name: 'Message Passing',
      path: '/dart/advanced/isolates/message-passing',
    },
  ],
};

export default Isolates;
