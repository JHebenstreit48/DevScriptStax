import type { Subpage } from '@/types/navigation';

const Triggers: Subpage = {
  name: 'Triggers',
  subpages: [
    {
      name: 'HTTP & Callable',
      path: '/firebase-functions/basics/triggers/http-callable',
    },
    {
      name: 'Firestore & Storage',
      path: '/firebase-functions/basics/triggers/firestore-storage',
    },
  ],
};

export default Triggers;
