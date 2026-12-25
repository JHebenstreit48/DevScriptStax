import type { Subpage } from '@/types/navigation';

const StateReducers: Subpage = {
  name: 'State & Reducers',
  subpages: [
    {
      name: 'Actions & Reducers',
      path: '/redux/basics/state-reducers/actions-and-reducers',
    },
    {
      name: 'Immutability Basics',
      path: '/redux/basics/state-reducers/immutability-basics',
    },
  ],
};

export default StateReducers;
