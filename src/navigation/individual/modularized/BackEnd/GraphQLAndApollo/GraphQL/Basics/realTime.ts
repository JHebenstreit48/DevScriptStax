import type { Subpage } from '@/types/navigation';

const RealTime: Subpage = {
  name: 'Real-Time',
  subpages: [
    {
      name: 'Subscriptions',
      path: '/graphql/basics/real-time/subscriptions',
    },
    {
      name: 'Variables & Fragments',
      path: '/graphql/basics/real-time/variables-fragments',
    },
  ],
};

export default RealTime;
